// Ikon garis/isi sederhana untuk halaman /v2. Semua dekoratif (aria-hidden).

type P = { className?: string };
const svg = (path: React.ReactNode, viewBox = "0 0 24 24", fill = "none") =>
    function Icon({ className }: P) {
        return (
            <svg className={className} viewBox={viewBox} fill={fill} aria-hidden="true">
                {path}
            </svg>
        );
    };

export const Apple = svg(
    <path
        fill="currentColor"
        d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.84.86-3.6 2.18-1.54 2.67-.39 6.62 1.1 8.79.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.3-3.5zM14.2 6.13c.6-.74 1.01-1.75.9-2.77-.87.04-1.94.59-2.56 1.32-.56.64-1.05 1.68-.92 2.67.97.08 1.97-.49 2.58-1.22z"
    />,
);
export const Play = svg(
    <>
        <path fill="currentColor" d="M4.4 2.6 13.6 12l-9.2 9.4c-.25-.2-.4-.52-.4-.9V3.5c0-.38.15-.7.4-.9z" />
        <path fill="currentColor" opacity=".75" d="m16.6 8.9-3 3.1 3 3.1 3.4-1.9c.9-.5.9-1.9 0-2.4z" />
        <path fill="currentColor" opacity=".55" d="M4.4 2.6c.3-.24.74-.3 1.17-.06L16.6 8.9 13.6 12z" />
        <path fill="currentColor" opacity=".9" d="M13.6 12l3 3.1L5.57 21.46c-.43.24-.87.18-1.17-.06z" />
    </>,
);
export const Star = svg(<path fill="currentColor" d="m12 2.8 2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17l-5.7 3.1 1.2-6.3L2.9 9.4l6.3-.8z" />);
export const Heart = svg(<path fill="currentColor" d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />);
export const HeartLine = svg(<path stroke="currentColor" strokeWidth="1.6" d="M12 19.5s-7-4.3-7-9.4A4 4 0 0 1 12 7.6a4 4 0 0 1 7 2.5c0 5.1-7 9.4-7 9.4z" />);
export const Bag = svg(<path stroke="currentColor" strokeWidth="1.6" d="M5.5 8h13l-1 12h-11zM9 8V6.5a3 3 0 0 1 6 0V8" />);
export const Menu = svg(<path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />);
export const Home = svg(<path stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="M4 10.5 12 4l8 6.5V20H4z" />);
export const Search = svg(<path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm9 2-4-4" />);
export const User = svg(<path stroke="currentColor" strokeWidth="1.6" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0" />);
export const Check = svg(<path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="m5 12.5 4.5 4.5L19 7.5" />);
export const CheckDot = svg(
    <>
        <circle cx="12" cy="12" r="10" fill="currentColor" />
        <path stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m7.5 12.3 3 3 6-6" />
    </>,
);
export const Arrow = svg(<path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M8 16 16 8M9.5 8H16v6.5" />);
export const Plus = svg(<path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" d="M12 4v16M4 12h16" />);
export const Insta = svg(
    <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </>,
);
export const Chevron = svg(<path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="m14.5 6-6 6 6 6" />);
export const Signal = svg(
    <path fill="currentColor" d="M2 16h3v4H2zm5-3h3v7H7zm5-3h3v10h-3zm5-4h3v14h-3z" />,
);
export const Battery = svg(
    <>
        <rect x="2" y="7" width="18" height="10" rx="3" stroke="currentColor" strokeWidth="1.4" />
        <rect x="4" y="9" width="14" height="6" rx="1.5" fill="currentColor" />
        <path fill="currentColor" d="M21.5 10.5h1v3h-1z" />
    </>,
);
