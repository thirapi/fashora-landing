// Ikon vektor dari situs Framer acuan (Pastela), warna mengikuti currentColor.
import type { ReactNode, SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { w?: number };

function Svg({ w = 2, children, ...rest }: P & { children: ReactNode }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
            {children}
        </svg>
    );
}

export const Bag = (p: P) => (
    <Svg {...p}>
        <path d="M 17.404 0 L 2.091 0 C 1.71 0 1.388 0.284 1.341 0.663 L 0.005 11.913 C -0.02 12.126 0.048 12.34 0.191 12.5 C 0.335 12.661 0.54 12.751 0.755 12.75 L 18.74 12.75 C 18.955 12.751 19.16 12.661 19.304 12.5 C 19.447 12.34 19.515 12.126 19.49 11.913 L 18.154 0.663 C 18.107 0.284 17.786 0 17.404 0 Z" transform="translate(2.252 6.75)" stroke="currentColor" />
        <path d="M 0 7.5 L 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 L 7.5 7.5" transform="translate(8.25 2.25)" stroke="currentColor" />
    </Svg>
);

export const Heart = (p: P) => (
    <Svg {...p}>
        <path d="M 9.75 16.5 C 9.75 16.5 0 11.25 0 5.063 C 0 2.267 2.267 0 5.063 0 C 7.18 0 8.994 1.154 9.75 3 C 10.506 1.154 12.32 0 14.438 0 C 17.233 0 19.5 2.267 19.5 5.063 C 19.5 11.25 9.75 16.5 9.75 16.5 Z" transform="translate(2.25 4.5)" stroke="currentColor" />
    </Svg>
);

export const Instagram = (p: P) => (
    <Svg {...p}>
        <path d="M 4.5 18 C 2.015 18 0 15.985 0 13.5 L 0 4.5 C 0 2.015 2.015 0 4.5 0 L 13.5 0 C 15.985 0 18 2.015 18 4.5 L 18 13.5 C 18 15.985 15.985 18 13.5 18 Z" transform="translate(3 3)" stroke="currentColor" />
        <path d="M 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 Z" transform="translate(8.25 8.25)" stroke="currentColor" strokeLinecap="butt" />
        <path d="M 0 1.125 C 0 0.504 0.504 0 1.125 0 C 1.746 0 2.25 0.504 2.25 1.125 C 2.25 1.746 1.746 2.25 1.125 2.25 C 0.504 2.25 0 1.746 0 1.125 Z" transform="translate(15.75 6)" fill="currentColor" />
    </Svg>
);

export const Pinterest = (p: P) => (
    <Svg {...p}>
        <path d="M 3 0 L 0 12.75" transform="translate(9 8.25)" stroke="currentColor" />
        <path d="M 1.003 11.247 C -0.572 8.517 -0.271 5.093 1.756 2.678 C 3.782 0.264 7.102 -0.625 10.064 0.452 C 13.027 1.53 14.999 4.345 15 7.497 C 15 11.639 12 14.247 9 14.247 C 6 14.247 5.097 12.272 5.097 12.272" transform="translate(5.25 3.003)" stroke="currentColor" />
    </Svg>
);

export const Returns = (p: P) => (
    <Svg {...p}>
        <path d="M 0 4.5 L 4.5 4.5 L 4.5 0" transform="translate(15.75 4.5)" stroke="currentColor" />
        <path d="M 14.25 5.068 L 11.599 2.416 C 8.403 -0.779 3.232 -0.809 0 2.349" transform="translate(6 3.932)" stroke="currentColor" />
        <path d="M 4.5 0 L 0 0 L 0 4.5" transform="translate(3.75 15)" stroke="currentColor" />
        <path d="M 0 0 L 2.651 2.651 C 5.847 5.846 11.018 5.877 14.25 2.719" transform="translate(3.75 15)" stroke="currentColor" />
    </Svg>
);

export const Search = (p: P) => (
    <Svg {...p}>
        <path d="M 0 7.5 C 0 3.358 3.358 0 7.5 0 C 11.642 0 15 3.358 15 7.5 C 15 11.642 11.642 15 7.5 15 C 3.358 15 0 11.642 0 7.5 Z" transform="translate(3 3)" stroke="currentColor" />
        <path d="M 0 0 L 5.197 5.197" transform="translate(15.803 15.803)" stroke="currentColor" />
    </Svg>
);

export const Star = (p: P) => (
    <Svg {...p}>
        <path d="M 9.749 15.477 L 14.879 18.632 C 15.151 18.797 15.496 18.782 15.753 18.594 C 16.01 18.406 16.128 18.082 16.053 17.772 L 14.658 11.886 L 19.223 7.948 C 19.461 7.739 19.552 7.409 19.455 7.108 C 19.357 6.806 19.09 6.592 18.774 6.563 L 12.783 6.075 L 10.475 0.488 C 10.354 0.193 10.068 0 9.749 0 C 9.431 0 9.144 0.193 9.023 0.488 L 6.715 6.075 L 0.724 6.563 C 0.406 6.59 0.136 6.806 0.038 7.109 C -0.06 7.412 0.034 7.745 0.275 7.953 L 4.84 11.89 L 3.445 17.772 C 3.37 18.082 3.488 18.406 3.745 18.594 C 4.002 18.782 4.347 18.797 4.619 18.632 Z" transform="translate(2.251 2.25)" fill="currentColor" />
        <path d="M 9.749 15.477 L 14.879 18.632 C 15.151 18.797 15.496 18.782 15.753 18.594 C 16.01 18.406 16.128 18.082 16.053 17.772 L 14.658 11.886 L 19.223 7.948 C 19.461 7.739 19.552 7.409 19.455 7.108 C 19.357 6.806 19.09 6.592 18.774 6.563 L 12.783 6.075 L 10.475 0.488 C 10.354 0.193 10.068 0 9.749 0 C 9.431 0 9.144 0.193 9.023 0.488 L 6.715 6.075 L 0.724 6.563 C 0.406 6.59 0.136 6.806 0.038 7.109 C -0.06 7.412 0.034 7.745 0.275 7.953 L 4.84 11.89 L 3.445 17.772 C 3.37 18.082 3.488 18.406 3.745 18.594 C 4.002 18.782 4.347 18.797 4.619 18.632 Z" transform="translate(2.251 2.25)" stroke="currentColor" />
    </Svg>
);

export const TikTok = (p: P) => (
    <Svg {...p}>
        <path d="M 12.75 7.313 C 14.279 8.413 16.116 9.004 18 9 L 18 5.25 C 15.101 5.25 12.75 2.899 12.75 0 L 9 0 L 9 12.375 C 8.999 13.675 8.047 14.78 6.76 14.97 C 5.474 15.161 4.242 14.382 3.863 13.137 C 3.485 11.893 4.075 10.56 5.25 10.002 L 5.25 6 C 2.266 6.532 0 9.238 0 12.375 C 0 15.896 2.854 18.75 6.375 18.75 C 9.896 18.75 12.75 15.896 12.75 12.375 Z" transform="translate(3 2.25)" stroke="currentColor" />
    </Svg>
);

export const Truck = (p: P) => (
    <Svg {...p}>
        <path d="M 0 0 L 3.992 0 C 4.298 0 4.573 0.185 4.688 0.469 L 6 3.75" transform="translate(17.25 7.5)" stroke="currentColor" />
        <path d="M 0 0 L 15 0" transform="translate(2.25 13.5)" stroke="currentColor" />
        <path d="M 0 2.25 C 0 1.007 1.007 0 2.25 0 C 3.493 0 4.5 1.007 4.5 2.25 C 4.5 3.493 3.493 4.5 2.25 4.5 C 1.007 4.5 0 3.493 0 2.25 Z" transform="translate(15.75 15.75)" stroke="currentColor" />
        <path d="M 0 2.25 C 0 1.007 1.007 0 2.25 0 C 3.493 0 4.5 1.007 4.5 2.25 C 4.5 3.493 3.493 4.5 2.25 4.5 C 1.007 4.5 0 3.493 0 2.25 Z" transform="translate(5.25 15.75)" stroke="currentColor" />
        <path d="M 6 0 L 0 0" transform="translate(9.75 18)" stroke="currentColor" />
        <path d="M 0 0 L 6 0 L 6 6 C 6 6.414 5.664 6.75 5.25 6.75 L 3 6.75" transform="translate(17.25 11.25)" stroke="currentColor" />
        <path d="M 3 12 L 0.75 12 C 0.336 12 0 11.664 0 11.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 15 0 L 15 9.878" transform="translate(2.25 6)" stroke="currentColor" />
    </Svg>
);

export const User = (p: P) => (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth={18} strokeLinecap="round" aria-hidden="true" {...p}>
        <circle cx="128" cy="96" r="56" />
        <path d="M32 216c16-36 52-56 96-56s80 20 96 56" />
    </svg>
);

export const Menu = (p: P) => (
    <Svg {...p}>
        <path d="M 0 0 L 16.5 0" transform="translate(3.75 6)" stroke="currentColor" />
        <path d="M 0 0 L 16.5 0" transform="translate(3.75 12)" stroke="currentColor" />
        <path d="M 0 0 L 16.5 0" transform="translate(3.75 18)" stroke="currentColor" />
    </Svg>
);

export const Close = (p: P) => (
    <Svg {...p}>
        <path d="M18.75 5.25 5.25 18.75M18.75 18.75 5.25 5.25" stroke="currentColor" />
    </Svg>
);
