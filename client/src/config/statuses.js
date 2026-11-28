// Nhãn và màu của các trạng thái, dùng cho StatusBadge.
// Module sau (dịch vụ, đồ ăn, tour, hỗ trợ) chỉ cần thêm trạng thái mới vào đây.
// tone là một khóa trong TONE_CLASSES của StatusBadge.
const STATUS_CONFIG = {
  pending: { label: 'Pending', tone: 'amber' },
  confirmed: { label: 'Confirmed', tone: 'sky' },
  checked_in: { label: 'Checked in', tone: 'teal' },
  checked_out: { label: 'Checked out', tone: 'slate' },
  // Yêu cầu dịch vụ: pending → confirmed → in_progress → completed.
  in_progress: { label: 'In progress', tone: 'violet' },
  // Đơn đồ ăn: pending → confirmed → preparing → delivering → completed.
  preparing: { label: 'Preparing', tone: 'violet' },
  delivering: { label: 'Delivering', tone: 'teal' },
  completed: { label: 'Completed', tone: 'emerald' },
  cancelled: { label: 'Cancelled', tone: 'red' },
  // Trạng thái của phòng (admin quản lý). Khách chỉ thấy phòng available và maintenance.
  available: { label: 'Available', tone: 'emerald' },
  maintenance: { label: 'Maintenance', tone: 'amber' },
  inactive: { label: 'Inactive', tone: 'slate' },
  // Bật/tắt của danh mục: dịch vụ và tour dùng active/inactive, món ăn dùng available/unavailable.
  active: { label: 'Active', tone: 'emerald' },
  unavailable: { label: 'Unavailable', tone: 'slate' },
  // Tài khoản người dùng (admin quản lý): vai trò và trạng thái khóa.
  guest: { label: 'Guest', tone: 'sky' },
  admin: { label: 'Admin', tone: 'violet' },
  locked: { label: 'Locked', tone: 'red' },
  // Thanh toán QR giả lập (mục 11 của docs/api.md).
  unpaid: { label: 'Unpaid', tone: 'amber' },
  paid: { label: 'Paid', tone: 'emerald' },
  refunded: { label: 'Refunded', tone: 'slate' },
  // Voucher: active và inactive dùng chung nhãn ở trên.
  scheduled: { label: 'Scheduled', tone: 'sky' },
  expired: { label: 'Expired', tone: 'slate' },
  used_up: { label: 'Used up', tone: 'violet' },
  // Yêu cầu hỗ trợ: open → in_progress → resolved.
  open: { label: 'Open', tone: 'amber' },
  resolved: { label: 'Resolved', tone: 'emerald' },
};

const toTabs = (statuses) => [
  { value: '', label: 'All' },
  ...statuses.map((status) => ({ value: status, label: STATUS_CONFIG[status].label })),
];

// Trạng thái lạ: "in_progress" thành "In progress", màu xám.
export const getStatusConfig = (status) => {
  if (STATUS_CONFIG[status]) {
    return STATUS_CONFIG[status];
  }
  const text = String(status ?? '').replace(/_/g, ' ');
  return { label: text.charAt(0).toUpperCase() + text.slice(1), tone: 'slate' };
};

// Các tab lọc của trang "My bookings", theo đúng luồng trạng thái của đơn đặt phòng.
export const BOOKING_STATUS_TABS = toTabs([
  'pending',
  'confirmed',
  'checked_in',
  'checked_out',
  'cancelled',
]);

// Các bước của đơn đặt phòng; cancelled hiện riêng.
export const BOOKING_STEPS = ['pending', 'confirmed', 'checked_in', 'checked_out'];

// Đơn đặt phòng còn hủy hoặc đổi được ở phía khách.
export const CANCELLABLE_BOOKING_STATUSES = ['pending', 'confirmed'];
export const EDITABLE_BOOKING_STATUS = 'pending';

// Các tab lọc của trang "My service requests".
export const SERVICE_REQUEST_STATUS_TABS = toTabs([
  'pending',
  'confirmed',
  'in_progress',
  'completed',
  'cancelled',
]);

// Các bước của yêu cầu dịch vụ, đơn tour và đơn vận chuyển (cùng một luồng); cancelled hiện riêng.
export const SERVICE_REQUEST_STEPS = ['pending', 'confirmed', 'in_progress', 'completed'];

// Khách chỉ tự hủy được yêu cầu dịch vụ còn pending.
export const CANCELLABLE_SERVICE_REQUEST_STATUS = 'pending';

// Các tab lọc của trang "My food orders".
export const FOOD_ORDER_STATUS_TABS = toTabs([
  'pending',
  'confirmed',
  'preparing',
  'delivering',
  'completed',
  'cancelled',
]);

// Khách chỉ tự hủy được đơn đồ ăn còn pending.
export const CANCELLABLE_FOOD_ORDER_STATUS = 'pending';

// Các tab lọc và các bước của yêu cầu hỗ trợ. Chỉ admin đổi trạng thái.
export const TICKET_STEPS = ['open', 'in_progress', 'resolved'];
export const TICKET_STATUS_TABS = toTabs(TICKET_STEPS);

// Trạng thái của phòng và các tab lọc ở trang quản lý phòng.
export const ROOM_STATUSES = ['available', 'maintenance', 'inactive'];
export const ROOM_STATUS_TABS = toTabs(ROOM_STATUSES);
