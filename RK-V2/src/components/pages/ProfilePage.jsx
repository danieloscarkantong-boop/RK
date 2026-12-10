import { Link } from "react-router";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ProfilePage() {
  const { currentUser, logout } = useStore();

  return (
    <div className="min-h-screen  px-4 py-10 font-mono  sm:px-8">
      <Seo
        title="Account Profile — Rumah Keyboard"
        description="Profil akun pelanggan Rumah Keyboard."
        canonicalPath="/profile"
        noIndex
      />
      <div className="mx-auto max-w-xl border bg-brand-700 border-brand-accent p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-accent pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-widest opacity-70">
              RUMAH KEYBOARD // MEMBER
            </p>
            <h1 className="mt-1 text-xl font-bold uppercase sm:text-2xl">
              Account Profile
            </h1>
          </div>
        </div>

        <dl className="divide-y divide-brand-accent py-4 text-xs">
          {/* <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
            <dt className="font-bold uppercase opacity-70">Member ID</dt>
            <dd className="font-bold">#{currentUser?.id || "—"}</dd>
          </div> */}

          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
            <dt className="font-bold uppercase opacity-70">Name</dt>
            <dd className="font-bold uppercase">
              {currentUser?.name || "Member"}
            </dd>
          </div>

          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
            <dt className="font-bold uppercase opacity-70">Email</dt>
            <dd className="font-semibold">{currentUser?.email || "—"}</dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-brand-accent pt-5">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="border border-brand-900 px-3.5 py-2 text-xs font-bold uppercase hover:bg-brand-900 hover:text-white"
            >
              Back to Store
            </Link>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" size="" className={`font-bold`}>
                Logout
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-none! border-brand-900! font-mono">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-sm font-bold uppercase tracking-wider">
                  Confirm Logout
                </AlertDialogTitle>
                <AlertDialogDescription className="text-xs">
                  Are you sure you want to end your current session?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="gap-2 sm:space-x-0">
                <AlertDialogCancel className="rounded-none border-brand-900 bg-transparent text-xs font-bold uppercase text-brand-900 hover:bg-brand-800 hover:text-brand-700 hover:border-none">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={logout}
                  className="rounded-none border border-red-700 bg-red-700 text-xs font-bold uppercase text-white hover:bg-red-800"
                >
                  Logout
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}
