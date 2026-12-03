import { UserRound, ShieldCheck, LogIn, Loader2 } from "lucide-react";

const accounts = [
    { role: "Customer", username: "qc.test", password: "qwerty123", icon: UserRound },
    { role: "Admin", username: "adminqq", password: "qwerty123", icon: ShieldCheck },
];

const DemoAccount = ({ onSelect, disabled, activeUsername }) => {
    return (
        <div className="mt-6">
            <div className="flex items-center gap-3 text-xs text-neutral-400">
                <span className="h-px flex-1 bg-gray-300" />
                Or try a demo account
                <span className="h-px flex-1 bg-gray-300" />
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {accounts.map((account) => {
                    const isLoading = activeUsername === account.username;
                    const Icon = isLoading ? Loader2 : account.icon;

                    return (
                        <button
                            key={account.role}
                            type="button"
                            disabled={disabled}
                            onClick={() => onSelect({ username: account.username, password: account.password })}
                            className="flex items-center gap-3 rounded-md border border-gray-300 bg-white p-3 text-left transition hover:border-[#ff5e1f] hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span className="shrink-0 rounded-lg bg-orange-50 p-2 text-[#ff5e1f]">
                                <Icon className={`h-5 w-5 ${isLoading ? "animate-spin" : ""}`} />
                            </span>
                            <span className="flex-1 text-sm font-semibold text-neutral-900">
                                {isLoading ? "Logging in…" : `${account.role} Demo`}
                            </span>
                            <LogIn className="h-4 w-4 text-neutral-400" />
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default DemoAccount;