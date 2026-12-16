import { ProfileForm } from "@/components/profile/profile-form";
import { AvatarUploader } from "@/components/profile/avatar-uploader";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { targetExams } from "@/features/profile/validation";

export default async function ProfilePage() {
  const user = await requireAuthenticatedUser();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("full_name, email, target_exam")
    .eq("id", user.id)
    .maybeSingle();
  if (error) throw new Error("Profile could not be loaded.");
  const targetExam =
    targetExams.find((item) => item === data?.target_exam) ??
    "Bangladesh Bank Assistant Programmer";

  return (
    <section className="mx-auto w-full max-w-2xl rounded-3xl border border-border bg-surface p-5 sm:p-8">
      <p className="text-sm font-semibold text-accent">Account</p>
      <h1 className="mt-1 text-3xl font-bold">Profile settings</h1>
      <div className="mt-6">
        <span className="mb-2 block text-sm font-medium">Email</span>
        <p className="min-h-11 rounded-xl border border-border bg-surface-muted px-3 py-2.5 text-muted">{data?.email ?? "Email unavailable"}</p>
      </div>
      <ProfileForm fullName={data?.full_name ?? ""} targetExam={targetExam} />
      <AvatarUploader />
    </section>
  );
}
