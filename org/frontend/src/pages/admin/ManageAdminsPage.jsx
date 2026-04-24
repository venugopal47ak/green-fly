import { useEffect, useMemo, useState } from 'react';
import {
  Edit,
  Loader2,
  Mail,
  Save,
  Shield,
  Trash2,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppContext } from '../../hooks/useAppContext';
import { adminService } from '../../services/api';

const emptyForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const formatJoinedDate = (value) => {
  if (!value) return 'Access active';

  const joinedDate = new Date(value);
  if (Number.isNaN(joinedDate.getTime())) return value;

  return joinedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const ManageAdminsPage = () => {
  const { user } = useAppContext();
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddingAdmin, setIsAddingAdmin] = useState(false);
  const [editingAdminId, setEditingAdminId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [deletingAdminId, setDeletingAdminId] = useState(null);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const data = await adminService.getAdmins();
      setAdmins(data);
    } catch (error) {
      toast.error('Failed to load admin accounts');
      setAdmins([
        {
          id: user?.id || 'super-admin',
          name: user?.name || 'Super Admin',
          email: user?.email || 'super@gopalpickels.com',
          role: 'superadmin',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const totals = useMemo(
    () => ({
      total: admins.length,
      superAdmins: admins.filter((admin) => admin.role === 'superadmin').length,
      admins: admins.filter((admin) => admin.role === 'admin').length,
    }),
    [admins],
  );

  const resetForm = () => {
    setFormData(emptyForm);
    setErrors({});
    setIsAddingAdmin(false);
    setEditingAdminId(null);
  };

  const validateForm = (mode) => {
    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address';
    }

    const isCreateMode = mode === 'create';
    const wantsPasswordUpdate = Boolean(formData.password || formData.confirmPassword);

    if (isCreateMode || wantsPasswordUpdate) {
      if (!formData.password) {
        nextErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        nextErrors.password = 'Password must be at least 6 characters';
      }

      if (formData.password !== formData.confirmPassword) {
        nextErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleAddAdmin = async () => {
    if (!validateForm('create')) return;

    try {
      setSubmitting(true);
      await adminService.addAdmin({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      await fetchAdmins();
      resetForm();
      toast.success('Admin added successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add admin');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditAdmin = (admin) => {
    setEditingAdminId(admin.id);
    setIsAddingAdmin(false);
    setErrors({});
    setFormData({
      name: admin.name,
      email: admin.email,
      password: '',
      confirmPassword: '',
    });
  };

  const handleSaveEdit = async (adminId) => {
    if (!validateForm('edit')) return;

    try {
      setSubmitting(true);
      await adminService.updateAdmin(adminId, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        ...(formData.password ? { password: formData.password } : {}),
      });
      await fetchAdmins();
      resetForm();
      toast.success('Admin updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update admin');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAdmin = async (adminId) => {
    if (adminId === user?.id) {
      toast.error('You cannot delete your own account');
      return;
    }

    const admin = admins.find((adminOption) => adminOption.id === adminId);
    if (admin?.role === 'superadmin') {
      toast.error('Super admin accounts cannot be deleted');
      return;
    }

    if (!window.confirm('Delete this admin account?')) return;

    try {
      setDeletingAdminId(adminId);
      await adminService.deleteAdmin(adminId);
      await fetchAdmins();
      toast.success('Admin deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete admin');
    } finally {
      setDeletingAdminId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="section-shell p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
              Admin Management
            </p>
            <h1 className="mt-4 font-display text-4xl text-ink">Manage admin access</h1>
            <p className="mt-3 max-w-3xl text-sm text-ink/70">
              Add admins who can view customer orders, delivery locations, order
              quantity, and product details. Super admins keep full control here.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsAddingAdmin(true);
              setEditingAdminId(null);
              setFormData(emptyForm);
              setErrors({});
            }}
            className="btn-primary gap-2"
          >
            <UserPlus size={18} />
            Add new admin
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <article className="section-shell p-6">
          <Users size={20} className="text-violet-600" />
          <p className="mt-4 text-sm text-ink/60">Total accounts</p>
          <p className="mt-2 text-3xl font-bold text-ink">{totals.total}</p>
        </article>
        <article className="section-shell p-6">
          <Shield size={20} className="text-emerald-600" />
          <p className="mt-4 text-sm text-ink/60">Super admins</p>
          <p className="mt-2 text-3xl font-bold text-ink">{totals.superAdmins}</p>
        </article>
        <article className="section-shell p-6">
          <User size={20} className="text-sky-600" />
          <p className="mt-4 text-sm text-ink/60">Admins</p>
          <p className="mt-2 text-3xl font-bold text-ink">{totals.admins}</p>
        </article>
      </div>

      {(isAddingAdmin || editingAdminId) && (
        <section className="section-shell p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">
                {editingAdminId ? 'Edit admin account' : 'Add new admin'}
              </h2>
              <p className="mt-2 text-sm text-ink/70">
                {editingAdminId
                  ? 'Update account details or reset the password.'
                  : 'Create a new admin with access to customer order operations.'}
              </p>
            </div>
            <button type="button" onClick={resetForm} className="btn-secondary gap-2">
              <X size={16} />
              Cancel
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">Name</span>
              <input
                type="text"
                value={formData.name}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, name: event.target.value }))
                }
                className="input-field"
                placeholder="Enter admin name"
              />
              {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">Email</span>
              <input
                type="email"
                value={formData.email}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, email: event.target.value }))
                }
                className="input-field"
                placeholder="Enter admin email"
              />
              {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">
                {editingAdminId ? 'New password' : 'Password'}
              </span>
              <input
                type="password"
                value={formData.password}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, password: event.target.value }))
                }
                className="input-field"
                placeholder={
                  editingAdminId ? 'Leave blank to keep current password' : 'Enter password'
                }
              />
              {errors.password && (
                <p className="mt-2 text-sm text-red-600">{errors.password}</p>
              )}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">
                Confirm password
              </span>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    confirmPassword: event.target.value,
                  }))
                }
                className="input-field"
                placeholder="Confirm password"
              />
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-600">{errors.confirmPassword}</p>
              )}
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={editingAdminId ? () => handleSaveEdit(editingAdminId) : handleAddAdmin}
              disabled={submitting}
              className="btn-primary gap-2"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {editingAdminId ? 'Save changes' : 'Create admin'}
            </button>
            <button type="button" onClick={resetForm} className="btn-secondary">
              Cancel
            </button>
          </div>
        </section>
      )}

      <section className="space-y-4">
        {loading ? (
          <div className="section-shell flex items-center justify-center gap-3 p-8 text-ink/70">
            <Loader2 size={22} className="animate-spin text-emerald-600" />
            Loading admins...
          </div>
        ) : (
          admins.map((admin) => {
            const isEditingThisAdmin = editingAdminId === admin.id;
            const isCurrentUser = admin.id === user?.id;
            const isSuperAdmin = admin.role === 'superadmin';

            return (
              <article key={admin.id} className="section-shell p-6">
                <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                      <User size={22} className="text-emerald-700" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-xl font-bold text-ink">{admin.name}</h2>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isSuperAdmin
                              ? 'bg-violet-100 text-violet-700'
                              : 'bg-sky-100 text-sky-700'
                          }`}
                        >
                          {isSuperAdmin ? 'Super Admin' : 'Admin'}
                        </span>
                        {isCurrentUser && (
                          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                            You
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-ink/65">
                        <span className="inline-flex items-center gap-2">
                          <Mail size={16} className="text-emerald-600" />
                          {admin.email}
                        </span>
                        <span>Joined: {formatJoinedDate(admin.createdAt)}</span>
                      </div>

                      <p className="mt-3 text-sm text-ink/65">
                        Can access the admin area to review orders, delivery details,
                        quantity, and product information.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleEditAdmin(admin)}
                      disabled={isEditingThisAdmin || submitting}
                      className="btn-secondary gap-2"
                    >
                      <Edit size={16} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAdmin(admin.id)}
                      disabled={isSuperAdmin || isCurrentUser || deletingAdminId === admin.id}
                      className="inline-flex items-center justify-center rounded-full bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingAdminId === admin.id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <>
                          <Trash2 size={16} />
                          <span className="ml-2">Delete</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};

export default ManageAdminsPage;
