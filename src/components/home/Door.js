/**
 * One arched door, drawn with CSS.
 * state: "closed" | "ajar" (hover) | "open" (clicked)
 * Sizes inside use cqw (a percentage of the door width), so the door looks the same at any size.
 */
export default function Door({ door, state = "closed" }) {
  const swing =
    state === "open" ? "[transform:rotateY(-105deg)]" : state === "ajar" ? "[transform:rotateY(-20deg)]" : "[transform:rotateY(0deg)]";
  const gold = "bg-gradient-to-b from-[#FBE7A6] via-[#E0B85A] to-[#A9802F]";

  return (
    <div className="relative aspect-[10/17] w-full [container-type:inline-size]">
      {/* frame */}
      <div
        className="absolute inset-0 rounded-t-full p-[5.5%] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.55)]"
        style={{ background: "rgb(var(--doorframe))", boxShadow: "inset 0 2px 0 rgba(255,255,255,0.12), 0 20px 40px -18px rgba(0,0,0,0.55)" }}
      >
        {/* the dark room behind the door */}
        <div className="relative h-full w-full overflow-hidden rounded-t-full bg-[#0c0f11] [perspective:700px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_85%,rgba(255,220,160,0.18),transparent_65%)]" />
          {/* the door leaf */}
          <div
            className={`absolute inset-0 origin-left rounded-t-full transition-transform duration-[650ms] ease-[cubic-bezier(.25,.8,.25,1)] [transform-style:preserve-3d] ${swing}`}
            style={{
              backgroundColor: door.color,
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(0,0,0,0.13) 0 1px, transparent 1px 2.6cqw), linear-gradient(90deg, rgba(255,255,255,0.10), rgba(0,0,0,0.16))",
              boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.25), inset -6px 0 10px rgba(0,0,0,0.18)",
            }}
          >
            {/* inner bevel */}
            <span aria-hidden="true" className="absolute inset-[6%] rounded-t-full border border-black/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" />
            {/* name plate */}
            <span
              className={`absolute left-1/2 top-[26%] w-[56%] -translate-x-1/2 rounded-[2px] ${gold} px-[3%] py-[3%] text-center font-mono font-bold uppercase leading-[1.15] tracking-[0.06em] text-[#5A4313] shadow-[0_2px_4px_rgba(0,0,0,0.35)]`}
              style={{ fontSize: "5.2cqw" }}
            >
              {door.plate}
            </span>
            {/* lever handle: a round rose with the lever pointing left */}
            <span aria-hidden="true" className={`absolute right-[13%] top-[57%] rounded-full ${gold} shadow`} style={{ height: "6.5cqw", width: "6.5cqw" }} />
            <span
              aria-hidden="true"
              className={`absolute rounded-full ${gold} shadow-[0_2px_3px_rgba(0,0,0,0.4)]`}
              style={{ right: "16%", top: "calc(57% + 1.6cqw)", height: "3.2cqw", width: "20cqw" }}
            />
            {/* keyhole */}
            <span
              aria-hidden="true"
              className={`absolute right-[14.5%] top-[64%] flex items-center justify-center rounded-full ${gold} shadow`}
              style={{ height: "7cqw", width: "4cqw" }}
            >
              <span className="rounded-full bg-[#3a2a0a]" style={{ height: "3.4cqw", width: "1.2cqw" }} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
