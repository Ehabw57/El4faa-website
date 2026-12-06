import { ListChecks } from "lucide-react";
import { EmptyState } from "../../../components/feedback/EmptyState";
import { FormField } from "../../../components/forms/FormField";
import { Button } from "../../../components/ui/Button";
import { Checkbox } from "../../../components/ui/Checkbox";
import { Input } from "../../../components/ui/Input";
import { SearchInput } from "../../../components/ui/SearchInput";
import { Select } from "../../../components/ui/Select";
import { StatusBadge } from "../../../components/ui/StatusBadge";
import { Textarea } from "../../../components/ui/Textarea";
import { LoadingState } from "../../../components/feedback/LoadingState";
import { ErrorState } from "../../../components/feedback/ErrorState";
import { useState } from "react";
import { useToast } from "../../../hooks/useToast";
import { ConfirmDialog } from "../../../components/feedback/ConfirmDialog";
import { Pagination } from "../../../components/ui/Pagination";
import { getCurrentUser, login, logout } from "../../auth/auth.service";

export function DashboardPage() {
  /////////
  async function runAuthTest() {
    console.log("1) قبل الدخول:", await getCurrentUser());
    await login({ username: "admin", password: "password" });
    console.log("2) بعد الدخول:", await getCurrentUser());
    await logout();
    console.log("3) بعد الخروج:", await getCurrentUser());

    try {
      await login({ username: "admin", password: "غلط" });
    } catch (error) {
      console.log("4) كلمة سر غلط:", error);
    }
  }
  ///////////////////////
  const [open, setOpen] = useState(false);
  const { showToast } = useToast();
  const [page, setPage] = useState(1);
  // return <h2 className="text-headline-lg text-on-surface">لوحة الملخص</h2>;
  return (
    <>
      <Button isLoading>جارٍ التحقق...</Button>
      <FormField label="اسم الاحتياج" required error="هذا الحقل مطلوب">
        {(field) => <Input {...field} />}
      </FormField>
      <hr />
      <br />
      <br />
      <div className="flex max-w-xl flex-col gap-space-md">
        <SearchInput placeholder="البحث عن احتياج..." />
        <FormField label="التصنيف" required>
          {(field) => (
            <Select {...field}>
              <option>مواد بناء</option>
              <option>أجهزة طبية</option>
            </Select>
          )}
        </FormField>
        <FormField label="الوصف" hint="اختياري">
          {(field) => <Textarea {...field} placeholder="أضف التفاصيل..." />}
        </FormField>
        <Checkbox label="منشور على الموقع" />
        <Checkbox aria-label="تحديد الصورة" />
        <hr />
        <br />
        <br />
        <div className="flex flex-col gap-space-md">
          <div className="flex gap-space-sm">
            <StatusBadge status="published" />
            <StatusBadge status="hidden" />
          </div>
          <EmptyState
            icon={ListChecks}
            title="لا توجد احتياجات مضافة بعد"
            description="أضف بنود الاحتياج لتوضيح ما يحتاج إليه المشروع."
            action={<Button size="lg">إضافة أول بند احتياج</Button>}
          />
          <LoadingState />
          <ErrorState
            message="تعذر تحميل البيانات."
            onRetry={() => alert("retry")}
          />
        </div>
        <hr />
        <br />
        <br />
        <Button onClick={() => setOpen(true)}>إخفاء احتياج</Button>
        <ConfirmDialog
          open={open}
          title="إخفاء الاحتياج؟"
          description="لن يظهر هذا الاحتياج للزوار على الموقع العام، وستتمكن من إعادته في أي وقت."
          confirmLabel="تأكيد الإخفاء"
          onCancel={() => setOpen(false)}
          onConfirm={() => {
            setOpen(false);
            showToast("تم إخفاء الاحتياج عن الزوار بنجاح");
          }}
        />
        <hr />
        <br />
        <br />
        <Pagination
          page={page}
          totalPages={20}
          onPageChange={setPage}
          summary="عرض 20 من أصل 400 بند احتياج"
        />
        <hr />
        <br />
        <br />
        <Button onClick={runAuthTest}>تجربة الـ Auth</Button>
      </div>
    </>
  );
}
