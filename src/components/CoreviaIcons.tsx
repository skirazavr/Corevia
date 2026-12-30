interface IconProps {
  size?: number;
  color?: string;
}

export function DashboardIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <rect x="2.5" y="2.5" width="6.2" height="6.2" rx="1.8" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.45" />
      <rect x="11.3" y="2.5" width="6.2" height="6.2" rx="1.8" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.45" />
      <rect x="2.5" y="11.3" width="6.2" height="6.2" rx="1.8" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.45" />
      <rect x="11.3" y="11.3" width="6.2" height="6.2" rx="1.8" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.45" />
    </svg>
  );
}

export function DealsIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M7 5.5V4.3C7 3.58 7.58 3 8.3 3H11.7C12.42 3 13 3.58 13 4.3V5.5" stroke={color} strokeWidth="1.45" strokeLinecap="round" />
      <rect x="2.5" y="5.5" width="15" height="11.5" rx="2.6" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.45" />
      <rect x="8.2" y="10.2" width="3.6" height="2" rx="1" fill={color} />
    </svg>
  );
}

export function ClientsIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <circle cx="8" cy="6.8" r="3" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.45" />
      <path d="M3 16.2C3.6 13.4 5.5 12 8 12C10.5 12 12.4 13.4 13 16.2" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.45" strokeLinecap="round" />
      <circle cx="14.2" cy="7.5" r="2" stroke={color} strokeWidth="1.35" />
      <path d="M14.6 12.4C16 12.8 17 13.9 17.4 15.8" stroke={color} strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function ChatsIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path
        d="M3.2 6.2C3.2 4.43 4.63 3 6.4 3H13.6C15.37 3 16.8 4.43 16.8 6.2V11.2C16.8 12.97 15.37 14.4 13.6 14.4H8.4L4.7 17V14.1C3.78 13.48 3.2 12.42 3.2 11.2V6.2Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <circle cx="7.6" cy="8.7" r="1" fill={color} />
      <circle cx="10.2" cy="8.7" r="1" fill={color} />
      <circle cx="12.8" cy="8.7" r="1" fill={color} />
    </svg>
  );
}

export function TasksIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <rect x="3" y="3" width="14" height="14" rx="3.2" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.45" />
      <path d="M6.8 10.2L9.1 12.5L13.5 7.8" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NotificationsIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path
        d="M10 3C7.2 3 5.2 5.1 5.2 7.8V11.2L3.8 13.5C3.5 14 3.85 14.6 4.4 14.6H15.6C16.15 14.6 16.5 14 16.2 13.5L14.8 11.2V7.8C14.8 5.1 12.8 3 10 3Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M8.3 15.2C8.6 16.2 9.2 16.8 10 16.8C10.8 16.8 11.4 16.2 11.7 15.2" stroke={color} strokeWidth="1.45" strokeLinecap="round" />
    </svg>
  );
}

export function FoxAiIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M4.5 5.5L8.8 8.8C9.8 8.4 10.9 8.2 12 8.2C13.1 8.2 14.2 8.4 15.2 8.8L19.5 5.5L18.6 12.4C18.3 15.8 15.6 18.8 12 19.6C8.4 18.8 5.7 15.8 5.4 12.4L4.5 5.5Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="12.5" r="1.1" fill={color} />
      <circle cx="14.8" cy="12.5" r="1.1" fill={color} />
      <path d="M10.8 15.6L12 16.6L13.2 15.6" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
