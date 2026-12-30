interface IconProps {
  size?: number;
  color?: string;
}

/** Exact port of NavIconGlyph::Dashboard from Corevia-Desktop (24x24, 38% soft + 100% solid) */
export function DashboardIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2.8" y="2.8" width="8.2" height="9.8" rx="2.8" fill={color} />
      <rect x="13.0" y="2.8" width="8.2" height="6.4" rx="2.6" fill={color} fillOpacity="0.38" />
      <rect x="2.8" y="14.8" width="8.2" height="6.4" rx="2.6" fill={color} fillOpacity="0.38" />
      <rect x="13.0" y="11.4" width="8.2" height="9.8" rx="2.8" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Deals from Corevia-Desktop */
export function DealsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2.8" y="7.0" width="18.4" height="13.8" rx="3.8" fill={color} fillOpacity="0.38" />
      <path
        d="M8.4 7.0V5.2Q8.4 3.6 10.0 3.6H14.0Q15.6 3.6 15.6 5.2V7.0"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="9.4" y="11.4" width="5.2" height="3.2" rx="1.4" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Clients from Corevia-Desktop */
export function ClientsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="16.6" cy="8.4" r="2.9" fill={color} fillOpacity="0.38" />
      <rect x="12.4" y="13.0" width="8.6" height="6.8" rx="3.4" fill={color} fillOpacity="0.38" />
      <circle cx="9.2" cy="7.6" r="3.6" fill={color} />
      <rect x="3.0" y="13.2" width="12.4" height="7.4" rx="3.7" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Chats from Corevia-Desktop */
export function ChatsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12.0 2.8C18.0 2.8 21.4 6.4 21.4 11.4C21.4 16.4 18.0 19.8 12.0 19.8H8.2Q4.8 21.2 3.4 20.8Q4.2 18.8 4.4 17.0C3.2 15.4 2.6 13.5 2.6 11.4C2.6 6.4 6.0 2.8 12.0 2.8Z"
        fill={color}
        fillOpacity="0.38"
      />
      <rect x="7.6" y="8.8" width="8.8" height="2.1" rx="1.05" fill={color} />
      <rect x="7.6" y="12.6" width="5.8" height="2.1" rx="1.05" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Tasks from Corevia-Desktop */
export function TasksIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.0" fill={color} fillOpacity="0.38" />
      <path
        d="M7.6 12.4L10.8 15.6L16.8 9.0"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Assistant from Corevia-Desktop */
export function FoxAiIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M10.2 2.4Q10.8 10.4 18.8 11.0Q10.8 11.6 10.2 19.6Q9.6 11.6 1.6 11.0Q9.6 10.4 10.2 2.4Z"
        fill={color}
        fillOpacity="0.38"
      />
      <path
        d="M18.6 13.6Q18.9 17.4 22.2 17.7Q18.9 18.0 18.6 21.8Q18.3 18.0 15.0 17.7Q18.3 17.4 18.6 13.6Z"
        fill={color}
      />
      <circle cx="10.2" cy="11.0" r="2.1" fill={color} />
    </svg>
  );
}

/** Bell icon matching Corevia-Desktop layered solid style */
export function NotificationsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3.2C8.4 3.2 6 5.9 6 9.4V13.6L4.2 16.4C3.8 17 4.2 17.8 4.9 17.8H19.1C19.8 17.8 20.2 17 19.8 16.4L18 13.6V9.4C18 5.9 15.6 3.2 12 3.2Z"
        fill={color}
        fillOpacity="0.38"
      />
      <rect x="9.5" y="18.8" width="5.0" height="2.4" rx="1.2" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Leads */
export function LeadsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3.8 5.2H20.2L14.6 12.6V19.0Q14.6 20.2 13.2 19.8L10.2 18.2Q9.4 17.8 9.4 16.6V12.6Z" fill={color} fillOpacity="0.38" />
      <rect x="3.0" y="3.6" width="18.0" height="3.2" rx="1.6" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Quotes */
export function QuotesIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="4.0" y="2.8" width="16.0" height="18.4" rx="3.6" fill={color} fillOpacity="0.38" />
      <rect x="4.0" y="2.8" width="16.0" height="5.8" rx="3.2" fill={color} />
      <rect x="7.4" y="11.8" width="9.2" height="2.0" rx="1.0" fill={color} />
      <rect x="7.4" y="15.4" width="5.6" height="2.0" rx="1.0" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Companies */
export function CompaniesIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3.2" y="3.0" width="11.8" height="18.2" rx="2.8" fill={color} fillOpacity="0.38" />
      <rect x="15.0" y="9.0" width="5.8" height="12.2" rx="2.2" fill={color} />
      <rect x="6.6" y="7.0" width="5.0" height="2.0" rx="1.0" fill={color} />
      <rect x="6.6" y="11.0" width="5.0" height="2.0" rx="1.0" fill={color} />
      <rect x="7.6" y="15.6" width="3.0" height="5.6" rx="1.0" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Products */
export function ProductsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12.0 2.8L20.4 7.4V16.8L12.0 21.4L3.6 16.8V7.4Z" fill={color} fillOpacity="0.38" />
      <path d="M12.0 2.8L20.4 7.4L12.0 12.2L3.6 7.4Z" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Payments */
export function PaymentsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2.6" y="4.6" width="18.8" height="14.8" rx="3.8" fill={color} fillOpacity="0.38" />
      <rect x="2.6" y="7.8" width="18.8" height="3.0" fill={color} />
      <rect x="5.8" y="13.2" width="4.6" height="3.0" rx="1.0" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Documents */
export function DocumentsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M7.6 2.8H14.0L19.6 8.4V18.2Q19.6 21.2 16.6 21.2H7.4Q4.4 21.2 4.4 18.2V5.8Q4.4 2.8 7.6 2.8Z" fill={color} fillOpacity="0.38" />
      <path d="M14.0 2.8L19.6 8.4H15.6Q14.0 8.4 14.0 6.8Z" fill={color} />
      <rect x="7.8" y="12.4" width="8.4" height="2.0" rx="1.0" fill={color} />
      <rect x="7.8" y="16.0" width="5.4" height="2.0" rx="1.0" fill={color} />
    </svg>
  );
}

/** Exact port of NavIconGlyph::Reports */
export function ReportsIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="4.4" fill={color} fillOpacity="0.38" />
      <rect x="6.4" y="12.6" width="2.6" height="5.0" rx="1.3" fill={color} />
      <rect x="10.7" y="7.4" width="2.6" height="10.2" rx="1.3" fill={color} />
      <rect x="15.0" y="10.4" width="2.6" height="7.2" rx="1.3" fill={color} />
    </svg>
  );
}
