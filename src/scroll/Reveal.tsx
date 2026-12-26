import { type ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
	children: ReactNode;
	className?: string;
	/** Its place in a group, which comes in one after another */
	order?: number;
}

/**
 * Brings its content in the first time it scrolls into view. What is on screen
 * when the page opens stays put, and without scripts everything just shows.
 */
export function Reveal({ children, className = "", order = 0 }: RevealProps) {
	const ref = useRef<HTMLDivElement>(null);
	const [state, setState] = useState<"plain" | "hidden" | "shown">("plain");

	useEffect(() => {
		const element = ref.current;
		if (!element || element.getBoundingClientRect().top < innerHeight) return;
		setState("hidden");
		const views = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				setState("shown");
				views.disconnect();
			},
			{ rootMargin: "0px 0px -12% 0px" },
		);
		views.observe(element);
		return () => views.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			className={`reveal ${className}`}
			data-state={state}
			style={{ transitionDelay: state === "shown" ? `${order * 60}ms` : "0ms" }}
		>
			{children}
		</div>
	);
}
