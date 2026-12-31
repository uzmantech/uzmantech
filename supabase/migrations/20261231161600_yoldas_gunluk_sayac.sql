-- Yoldaş uygulamasının günlük güncelleme denetimi sayısı. Yalnızca gün ve toplam tutulur; IP, cihaz ya da kişi bilgisi yoktur.
create table public.yoldas_gunluk (
  gun date primary key,
  adet integer not null default 0 check (adet >= 0)
);
alter table public.yoldas_gunluk enable row level security;
revoke all on public.yoldas_gunluk from anon, authenticated;
grant select, insert, update on public.yoldas_gunluk to service_role;

create function public.yoldas_say() returns void
language sql security invoker set search_path = ''
as $$
  insert into public.yoldas_gunluk as y (gun, adet)
  values ((now() at time zone 'Europe/Istanbul')::date, 1)
  on conflict (gun) do update set adet = y.adet + 1;
$$;
revoke all on function public.yoldas_say() from public, anon, authenticated;
grant execute on function public.yoldas_say() to service_role;
