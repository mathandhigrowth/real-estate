import React from "react";

export default function GradientButton({
    label = "Click Me",
    onClick,
    gradient = "linear-gradient(rgb(255,116,12) 0%, rgb(255,75,0) 100%)",
    innerColor = "rgb(255,92,0)",
    className = "",
}) {
    return (
        <button
            onClick={onClick}
            className={`block h-full  rounded-[17px] px-2 py-2 opacity-100 shadow-[0px_35px_43px_0px_rgba(244,77,4,0.16),0px_6px_12px_0px_rgba(244,77,4,0.32),0px_2px_0px_0px_rgb(191,54,0)] ${className}`}
            style={{
                background: gradient,
            }}
        >
            <div
                className="rounded-[14px] opacity-100 shadow-[inset_0px_0.602187px_0.602187px_-1.25px_rgba(255,255,255,0.157),inset_0px_2.28853px_2.28853px_-2.5px_rgba(255,255,255,0.14),inset_0px_10px_10px_-3.75px_rgba(255,255,255,0.055),inset_0px_0.602187px_0.602187px_-1.25px_rgba(255,255,255,0.424),inset_0px_2.28853px_2.28853px_-2.5px_rgba(255,255,255,0.376),inset_0px_10px_10px_-3.75px_rgba(255,255,255,0.15),inset_0px_-0.796192px_1.11467px_-1.25px_rgba(255,47,10,0.96),inset_0px_-2.41451px_3.38031px_-2.5px_rgba(255,47,10,0.88),inset_0px_-6.38265px_8.93571px_-3.75px_rgba(255,47,10,0.682),inset_0px_-20px_28px_-5px_rgba(255,47,10,0),inset_0px_-0.716573px_3.58286px_-1.25px_rgba(0,0,0,0.047),inset_0px_-2.17306px_10.8653px_-2.5px_rgba(0,0,0,0.043),inset_0px_-5.74439px_28.7219px_-3.75px_rgba(0,0,0,0.035),inset_0px_-18px_90px_-5px_rgba(0,0,0,0)]"
                style={{
                    backgroundColor: innerColor,
                }}
            >
                <div className="flex flex-col justify-start">
                    <p className="text-white text-[22px] leading-[145%] uppercase hover:bg-black/5 rounded-full px-4 py-2">
                        {label}
                    </p>
                </div>
            </div>
        </button>
    );
}
