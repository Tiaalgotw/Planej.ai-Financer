import type { InputHTMLAttributes } from "react"
import { Divider } from "./divider"

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    prefix?: string
    suffix?: string
}

export function Input({ prefix, suffix, ...rest }: InputProps) {
    return (
        <div className="big-input flex items-center rounded-md p-4 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)]">
            {prefix && (
                <>
                <span className="text-muted-foreground text-sm font-medium">
                    {prefix}
                </span>
                <Divider orientation="vertical" className="mx-2 h-6" />

                </>
            )}
            <input
             className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-sm focus:outline-none"
              autoFocus
                {...rest}
            />
            {suffix && (
                <>
                <Divider orientation="vertical" className="mx-2 h-6" />
                <span className="text-muted-foreground text-sm font-medium">
                    {suffix}
                </span>
                </>
            )}
        </div>
    )
} 