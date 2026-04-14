interface HeaderProps {
  userName: string;
  isLocked: boolean;
  onOpenSettings: () => void;
}

export function Header({ userName, isLocked, onOpenSettings }: HeaderProps) {
  return (
    <header className="text-center py-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-emerald-600 dark:text-emerald-400 tracking-tight">
        {userName ? `${userName}さんの` : ""}単位変換
      </h1>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        長さ・重さ・温度・面積・体積・速度・時間・データ量を瞬時に変換
      </p>
      {userName && !isLocked && (
        <button
          onClick={onOpenSettings}
          className="mt-1 text-xs text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
        >
          名前を変更
        </button>
      )}
    </header>
  );
}
