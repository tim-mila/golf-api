import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import UserAvatar from "@/lib/components/user-avatar/user-avatar";
import { auth0 } from "@/lib/auth0";
import SignOutButton from "@/lib/components/sign-out-button/sign-out-button";
import { ThemeToggle } from "@/lib/components/theme/theme-toggle";
import styles from "./user-menu.module.css";
import UserName from "@/lib/components/user/user-name";

export default function UserMenu({
  session,
}: {
  readonly session: Awaited<ReturnType<typeof auth0.getSession>>;
}) {
  return (
    <Popover className="relative">
      <PopoverButton>
        <UserAvatar session={session} />
      </PopoverButton>
      <PopoverPanel
        anchor="bottom start"
        className={`flex flex-col ${styles.userMenu}`}
      >
        <div className="flex flex-col items-center justify-center gap-2 pb-4">
          <UserName session={session} />
        </div>
        <div className="flex flex-row items-center justify-center gap-2">
          <ThemeToggle />
          <SignOutButton />
        </div>
      </PopoverPanel>
    </Popover>
  );
}
