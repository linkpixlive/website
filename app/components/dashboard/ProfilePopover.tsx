import { Menu } from "@base-ui/react/menu";
import { Form, Link, useRouteLoaderData } from "react-router";
import { Icon, type IconName } from "~/components/ui/Icon";
import { useTheme } from "~/contexts/useTheme";
import { menuRowClasses, menuRowDangerClasses } from "~/components/ui/header-styles";
import { getPublicPageUrl } from "./menu";
import { isSafeMediaUrl } from "~/util/safe-url";

export interface LayoutUser {
  id: string;
  name: string;
  email: string;
  username?: string;
  profileImageUrl?: string | null;
  usernameChangedAt?: string | null;
}

export function useCurrentUser(): LayoutUser | null {
  const data = useRouteLoaderData("routes/private/layout") as
    | { user: LayoutUser }
    | undefined;

  return data?.user ?? null;
}

export function getUserInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function ProfileMenuLink({
  to,
  icon,
  label,
  onNavigate,
}: {
  to: string;
  icon: IconName;
  label: string;
  onNavigate?: () => void;
}) {
  return (
    <Menu.LinkItem
      render={<Link to={to} onClick={onNavigate} />}
      closeOnClick
      className={menuRowClasses}
    >
      <Icon name={icon} size={20} strokeWidth={1.9} className="shrink-0 text-muted" />
      {label}
    </Menu.LinkItem>
  );
}

export function ProfileMenuContent({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const user = useCurrentUser();
  const username = user?.username;
  const { theme, toggleTheme } = useTheme();
  const initials = user ? getUserInitials(user.name) : "?";

  return (
    <>
      <div className="mb-2 flex items-center gap-3 rounded-[16px] bg-ink/5 p-3">
        {user?.profileImageUrl && isSafeMediaUrl(user.profileImageUrl) ? (
          <img
            src={user.profileImageUrl}
            alt=""
            aria-hidden="true"
            className="h-10 w-10 shrink-0 rounded-full object-cover border border-card shadow-2xs"
          />
        ) : (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-inverse text-[13px] font-extrabold text-on-inverse">
            {initials}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-ink">
            {user?.name ?? "Streamer"}
          </p>
          <p className="truncate text-xs font-medium text-ink/50">
            {user?.email ?? "—"}
          </p>
        </div>
      </div>

      <ProfileMenuLink
        to="/conta"
        icon="lock"
        label="Conta"
        onNavigate={onNavigate}
      />
      {username && (
        <Menu.LinkItem
          render={
            <a
              href={getPublicPageUrl(username)}
              target="_blank"
              rel="noreferrer"
              onClick={onNavigate}
              title="Minha página (abre em nova aba)"
            />
          }
          closeOnClick
          className={menuRowClasses}
        >
          <Icon
            name="link-minimalistic"
            size={20}
            strokeWidth={1.9}
            className="shrink-0 text-muted"
          />
          Minha página
          <Icon
            name="square-arrow-right-up"
            size={14}
            strokeWidth={1.9}
            className="ml-auto shrink-0 text-muted"
          />
        </Menu.LinkItem>
      )}

      <Menu.Item
        render={<button type="button" />}
        closeOnClick={false}
        onClick={toggleTheme}
        className={menuRowClasses}
      >
        <Icon
          name={theme === "dark" ? "sun" : "moon"}
          size={20}
          strokeWidth={1.9}
          className="shrink-0 text-muted"
        />
        Aparência
        <span className="ml-auto rounded-full bg-ink/5 px-2 py-0.5 text-[11px] font-bold text-muted">
          {theme === "dark" ? "Escuro" : "Claro"}
        </span>
      </Menu.Item>

      <div role="separator" className="my-2 border-t border-ink/10" />

      <Form method="post" action="/carteira">
        <input type="hidden" name="intent" value="logout" />
        <Menu.Item render={<button type="submit" />} className={menuRowDangerClasses}>
          <Icon name="logout" size={20} strokeWidth={1.9} className="shrink-0" />
          Sair da conta
        </Menu.Item>
      </Form>
    </>
  );
}
