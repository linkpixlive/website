import { Outlet, useLocation } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { RouteErrorState } from "~/components/ui/ErrorState";
import { useTheme } from "~/contexts/useTheme";
import { isLightOnlyRoute } from "~/contexts/ThemeProvider";
import { roundButtonClasses } from "~/components/ui/header-styles";

export default function PublicLayoutRoute() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const showThemeToggle = !isLightOnlyRoute(pathname);

  return (
    <div className="min-h-dvh flex flex-col relative">
      {showThemeToggle && (
        <div className="absolute top-4 right-4 z-10">
          <button
            type="button"
            aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            title={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            onClick={toggleTheme}
            className={roundButtonClasses}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={20} strokeWidth={1.9} />
          </button>
        </div>
      )}
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  );
}

export function ErrorBoundary() {
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <RouteErrorState />
    </div>
  );
}
