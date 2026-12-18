import { useEffect, useState } from "react";
import { useFetcher } from "react-router";
import { useToast } from "~/contexts/useToast";
import { useFetcherFeedback } from "~/hooks/useFetcherFeedback";

type UsernameActionData = { error: string; username: string };

interface UsernameFormProps {
  pageBase: string;
}

export function UsernameForm({ pageBase }: UsernameFormProps) {
  const { toast } = useToast();
  const fetcher = useFetcher<UsernameActionData>();
  const submitting = fetcher.state === "submitting";
  const [username, setUsername] = useState(fetcher.data?.username ?? "");
  const typing = username.length > 0;

  // O action devolve o username normalizado; reflete no input.
  useEffect(() => {
    if (fetcher.data?.username) setUsername(fetcher.data.username);
  }, [fetcher.data]);

  useFetcherFeedback({
    data: fetcher.data,
    state: fetcher.state,
    onResult: (data) => toast(data.error, "error"),
  });

  return (
    <fetcher.Form
      action="?index"
      method="post"
      className="mx-auto mt-8 flex w-full max-w-[440px] flex-col gap-4 rounded-[24px] bg-field p-2 ring-1 ring-transparent focus-within:ring-ink/20 sm:h-14 sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:py-1 sm:pl-6 sm:pr-2"
    >
      <div className="flex min-w-0 flex-1 items-center gap-0.5 px-2 py-1.5 sm:px-0 sm:py-0">
        <span
          aria-hidden="true"
          className={`min-w-0 shrink truncate text-[15.3px] font-medium transition-colors duration-200 ${
            typing ? "text-ink/35" : "text-ink/80"
          }`}
        >
          {pageBase}
        </span>
        <input
          type="text"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          aria-label="Username da sua página"
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          placeholder="username"
          className="w-0 min-w-0 flex-1 bg-transparent text-[15.3px] font-medium text-ink outline-none placeholder:text-ink/25"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="h-10 w-full shrink-0 cursor-pointer rounded-full bg-inverse px-4 text-[15.3px] font-medium text-on-inverse transition-colors enabled:hover:bg-inverse/80 disabled:opacity-60 sm:w-auto sm:px-5"
      >
        {submitting ? "Validando..." : "Criar conta"}
      </button>
    </fetcher.Form>
  );
}
