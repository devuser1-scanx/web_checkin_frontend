import { useEffect, useState } from "react";
import {
  changeUserNameApi,
  changeUserRoleApi,
  changeUserStatusApi,
  createUserApi,
  listUsersApi,
  removeUserApi,
  resetUserPasswordApi,
  type CreateUserPayload,
  type UserItem,
} from "../../api/adminApi";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Modal from "../../components/common/Modal";
import AlertModal from "../../components/common/AlertModal";

const initialForm: CreateUserPayload = {
  full_name: "",
  username: "",
  password: "",
  role_name: "staff",
  email: "",
  phone: "",
  employee_code: "",
  job_title: "",
  department: "",
};

type PasswordModalState = {
  open: boolean;
  userId: number | null;
  username: string;
  password: string;
};

type NameModalState = {
  open: boolean;
  userId: number | null;
  username: string;
  fullName: string;
  originalName: string;
};

type RemoveModalState = {
  open: boolean;
  userId: number | null;
  username: string;
};

type AlertModalState = {
  open: boolean;
  title: string;
  message: string;
  type: "success" | "error" | "info";
};

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [form, setForm] = useState<CreateUserPayload>(initialForm);

  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  const [alertModal, setAlertModal] = useState<AlertModalState>({
    open: false,
    title: "",
    message: "",
    type: "info",
  });

  const [passwordModal, setPasswordModal] = useState<PasswordModalState>({
    open: false,
    userId: null,
    username: "",
    password: "",
  });

  const [nameModal, setNameModal] = useState<NameModalState>({
    open: false,
    userId: null,
    username: "",
    fullName: "",
    originalName: "",
  });

  const [removeModal, setRemoveModal] = useState<RemoveModalState>({
    open: false,
    userId: null,
    username: "",
  });

  async function loadUsers() {
    try {
      setLoading(true);
      const data = await listUsersApi();
      setUsers(data);
    } catch (error: any) {
      console.error(error);
      showAlert("Load Users Failed", getApiErrorMessage(error), "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function updateForm<K extends keyof CreateUserPayload>(
    key: K,
    value: CreateUserPayload[K]
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function showAlert(
    title: string,
    message: string,
    type: "success" | "error" | "info" = "info"
  ) {
    setAlertModal({
      open: true,
      title,
      message,
      type,
    });
  }

  function closeAlert() {
    setAlertModal({
      open: false,
      title: "",
      message: "",
      type: "info",
    });
  }

  function getApiErrorMessage(error: any) {
    const detail = error?.response?.data?.detail;

    if (typeof detail === "string") {
      return detail;
    }

    if (Array.isArray(detail)) {
      return detail
        .map((item) => item?.msg || JSON.stringify(item))
        .join(", ");
    }

    return "Something went wrong. Please try again.";
  }

  async function handleCreateUser(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setCreating(true);

    try {
      await createUserApi(form);

      const createdUsername = form.username;

      setForm(initialForm);
      await loadUsers();

      showAlert(
        "User Created",
        `User "${createdUsername}" has been created successfully.`,
        "success"
      );
    } catch (error: any) {
      console.error(error);

      showAlert("Create User Failed", getApiErrorMessage(error), "error");
    } finally {
      setCreating(false);
    }
  }

  async function handleRoleChange(userId: number, role: "admin" | "staff") {
    try {
      setActionMessage("Updating role...");

      await changeUserRoleApi(userId, role);
      await loadUsers();

      showAlert("Role Updated", "User role updated successfully.", "success");
    } catch (error: any) {
      console.error(error);

      showAlert("Role Update Failed", getApiErrorMessage(error), "error");
      await loadUsers();
    } finally {
      setActionMessage("");
    }
  }

  async function handleStatusChange(userId: number, status: string) {
    try {
      setActionMessage("Updating status...");

      await changeUserStatusApi(userId, status);
      await loadUsers();

      showAlert("Status Updated", "User status updated successfully.", "success");
    } catch (error: any) {
      console.error(error);

      showAlert("Status Update Failed", getApiErrorMessage(error), "error");
      await loadUsers();
    } finally {
      setActionMessage("");
    }
  }

  function openNameModal(userId: number, username: string, fullName: string) {
    setNameModal({
      open: true,
      userId,
      username,
      fullName,
      originalName: fullName,
    });
  }

  function closeNameModal() {
    setNameModal({
      open: false,
      userId: null,
      username: "",
      fullName: "",
      originalName: "",
    });
  }

  async function handleSaveName() {
    const newName = nameModal.fullName.trim().replace(/\s+/g, " ");

    if (!nameModal.userId || !newName) {
      showAlert("Name Required", "Please enter a full name.", "error");
      return;
    }

    if (newName === nameModal.originalName) {
      closeNameModal();
      return;
    }

    try {
      setActionMessage("Updating name...");

      await changeUserNameApi(nameModal.userId, newName);

      closeNameModal();
      await loadUsers();

      showAlert("Name Updated", "User name updated successfully.", "success");
    } catch (error: any) {
      console.error(error);

      showAlert("Name Update Failed", getApiErrorMessage(error), "error");
    } finally {
      setActionMessage("");
    }
  }

  function openPasswordModal(userId: number, username: string) {
    setPasswordModal({
      open: true,
      userId,
      username,
      password: "",
    });
  }

  function closePasswordModal() {
    setPasswordModal({
      open: false,
      userId: null,
      username: "",
      password: "",
    });
  }

  async function handleResetPassword() {
    if (!passwordModal.userId || !passwordModal.password.trim()) {
      showAlert("Password Required", "Please enter a new password.", "error");
      return;
    }

    try {
      setActionMessage("Resetting password...");

      await resetUserPasswordApi(
        passwordModal.userId,
        passwordModal.password.trim()
      );

      closePasswordModal();

      showAlert(
        "Password Reset",
        "Password has been reset successfully.",
        "success"
      );
    } catch (error: any) {
      console.error(error);

      showAlert("Password Reset Failed", getApiErrorMessage(error), "error");
    } finally {
      setActionMessage("");
    }
  }

  function openRemoveModal(userId: number, username: string) {
    setRemoveModal({
      open: true,
      userId,
      username,
    });
  }

  function closeRemoveModal() {
    setRemoveModal({
      open: false,
      userId: null,
      username: "",
    });
  }

  async function handleRemoveUser() {
    if (!removeModal.userId) return;

    try {
      setActionMessage("Removing user...");

      const removedUsername = removeModal.username;

      await removeUserApi(removeModal.userId);

      closeRemoveModal();
      await loadUsers();

      showAlert(
        "User Removed",
        `User "${removedUsername}" has been removed successfully.`,
        "success"
      );
    } catch (error: any) {
      console.error(error);

      showAlert("Remove User Failed", getApiErrorMessage(error), "error");
    } finally {
      setActionMessage("");
    }
  }

  return (
    <div>
      <AlertModal
        open={alertModal.open}
        title={alertModal.title}
        message={alertModal.message}
        type={alertModal.type}
        onClose={closeAlert}
      />

      {actionMessage && (
        <Modal title="Please wait">
          <div className="py-4 text-center text-scanx-dark">
            <div className="mb-3 text-lg font-semibold">{actionMessage}</div>
            <p className="text-sm text-scanx-muted">
              Please do not close or refresh this page.
            </p>
          </div>
        </Modal>
      )}

      {nameModal.open && (
        <Modal title="Edit Name" onClose={closeNameModal}>
          <p className="mb-4 text-sm text-scanx-muted">
            Change the full name for{" "}
            <span className="font-semibold text-scanx-dark">
              {nameModal.username}
            </span>
            . The username will not change.
          </p>

          <Input
            label="Full Name"
            value={nameModal.fullName}
            required
            placeholder="Enter full name"
            onChange={(value) =>
              setNameModal((prev) => ({
                ...prev,
                fullName: value,
              }))
            }
          />

          <div className="mt-4 flex justify-end gap-3">
            <Button variant="secondary" onClick={closeNameModal}>
              Cancel
            </Button>

            <Button onClick={handleSaveName}>Save</Button>
          </div>
        </Modal>
      )}

      {passwordModal.open && (
        <Modal title="Reset Password" onClose={closePasswordModal}>
          <p className="mb-4 text-sm text-scanx-muted">
            Enter a new password for{" "}
            <span className="font-semibold text-scanx-dark">
              {passwordModal.username}
            </span>
            .
          </p>

          <Input
            label="New Password"
            type="password"
            value={passwordModal.password}
            required
            placeholder="Enter new password"
            onChange={(value) =>
              setPasswordModal((prev) => ({
                ...prev,
                password: value,
              }))
            }
          />

          <div className="mt-4 flex justify-end gap-3">
            <Button variant="secondary" onClick={closePasswordModal}>
              Cancel
            </Button>

            <Button onClick={handleResetPassword}>Reset Password</Button>
          </div>
        </Modal>
      )}

      {removeModal.open && (
        <Modal title="Remove User" onClose={closeRemoveModal}>
          <p className="text-sm text-scanx-dark">
            Are you sure you want to remove{" "}
            <span className="font-semibold">{removeModal.username}</span>?
          </p>

          <p className="mt-2 text-sm text-scanx-muted">
            This user will no longer be able to access the check-in/check-out
            system.
          </p>

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="secondary" onClick={closeRemoveModal}>
              Cancel
            </Button>

            <Button variant="danger" onClick={handleRemoveUser}>
              Remove User
            </Button>
          </div>
        </Modal>
      )}

      <h1 className="text-3xl font-bold text-scanx-dark">Users</h1>

      <p className="mt-1 text-sm text-scanx-muted">
        Create and manage ScanX staff/admin users
      </p>

      <section className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="text-xl font-semibold text-scanx-dark">
          Create New User
        </h2>

        <form
          onSubmit={handleCreateUser}
          className="mt-6 grid gap-4 md:grid-cols-2"
        >
          <Input
            label="Full Name"
            value={form.full_name}
            required
            placeholder="Enter full name"
            onChange={(value) => updateForm("full_name", value)}
          />

          <Input
            label="Username"
            value={form.username}
            required
            placeholder="Enter username"
            onChange={(value) => updateForm("username", value)}
          />

          <Input
            label="Password"
            type="password"
            value={form.password}
            required
            placeholder="Enter password"
            onChange={(value) => updateForm("password", value)}
          />

          <div className="mb-5">
            <label className="mb-2 block text-sm font-medium text-scanx-dark">
              Role
            </label>

            <select
              value={form.role_name}
              onChange={(event) =>
                updateForm("role_name", event.target.value as "admin" | "staff")
              }
              className="w-full rounded-md border border-scanx-border bg-white px-4 py-3 text-sm outline-none focus:border-scanx-gold"
            >
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <Input
            label="Email"
            value={form.email || ""}
            placeholder="Optional"
            onChange={(value) => updateForm("email", value)}
          />

          <Input
            label="Phone"
            value={form.phone || ""}
            placeholder="Optional"
            onChange={(value) => updateForm("phone", value)}
          />

          <Input
            label="Employee Code"
            value={form.employee_code || ""}
            placeholder="Optional"
            onChange={(value) => updateForm("employee_code", value)}
          />

          <Input
            label="Job Title"
            value={form.job_title || ""}
            placeholder="Optional"
            onChange={(value) => updateForm("job_title", value)}
          />

          <Input
            label="Department"
            value={form.department || ""}
            placeholder="Optional"
            onChange={(value) => updateForm("department", value)}
          />

          <div className="flex items-end">
            <Button type="submit" disabled={creating}>
              {creating ? "Creating..." : "Create User"}
            </Button>
          </div>
        </form>
      </section>

      <section className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="text-xl font-semibold text-scanx-dark">User List</h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-scanx-cream text-left">
                <th className="table-cell">Name</th>
                <th className="table-cell">Username</th>
                <th className="table-cell">Role</th>
                <th className="table-cell">Status</th>
                <th className="table-cell">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td className="table-cell" colSpan={5}>
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td className="table-cell text-scanx-muted" colSpan={5}>
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id}>
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          title="Edit name"
                          aria-label={`Edit name of ${user.username}`}
                          onClick={() =>
                            openNameModal(user.id, user.username, user.full_name)
                          }
                          className="rounded-md p-1 text-scanx-muted hover:bg-scanx-cream hover:text-scanx-dark"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                          </svg>
                        </button>

                        <span>{user.full_name}</span>
                      </div>
                    </td>

                    <td className="table-cell">{user.username}</td>

                    <td className="table-cell">
                      <select
                        value={user.role}
                        onChange={(event) =>
                          handleRoleChange(
                            user.id,
                            event.target.value as "admin" | "staff"
                          )
                        }
                        className="rounded-md border border-scanx-border px-2 py-1 text-sm"
                      >
                        <option value="staff">Staff</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    <td className="table-cell">
                      <select
                        value={user.status}
                        onChange={(event) =>
                          handleStatusChange(user.id, event.target.value)
                        }
                        className="rounded-md border border-scanx-border px-2 py-1 text-sm"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="banned">Banned</option>
                        <option value="removed">Removed</option>
                      </select>
                    </td>

                    <td className="table-cell">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            openPasswordModal(user.id, user.username)
                          }
                          className="rounded-md bg-scanx-dark px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Reset Password
                        </button>

                        <button
                          type="button"
                          onClick={() => openRemoveModal(user.id, user.username)}
                          className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}