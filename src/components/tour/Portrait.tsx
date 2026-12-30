import { useId } from "react";

import type { Expression } from "@/content/tour";

// Sabik from the front: dark wavy hair, orange hoodie. Flat colors with one shade each and no outlines.
// The left half of the face is drawn once and mirrored; hair and brows differ on purpose.
const C = {
    skin: "#dda07c",
    skinShade: "#c98461",
    skinDeep: "#b56c4b",
    line: "#7d3f2b",
    lip: "#c8765c",
    hair: "#26262c",
    hairDark: "#15151a",
    hairLight: "#3b3b45",
    white: "#fffdfa",
    iris: "#7a4326",
    pupil: "#1d110d",
    hoodie: "#ee9640",
    hoodieDark: "#d9701f",
    hoodieInside: "#9c4f1c",
    tee: "#4c7488",
    teeDark: "#34586b",
    cord: "#f6eee2",
};

const mirror = "translate(400 0) scale(-1 1)";

function Eye({ expression }: { expression: Expression }) {
    if (expression === "happy")
        return (
            <path
                d="M149 192 C155 180 175 179 184 191 C175 185 158 186 149 192 Z"
                fill={C.hairDark}
                stroke={C.hairDark}
                strokeWidth={1.6}
                strokeLinejoin="round"
            />
        );
    return (
        <>
            <path d="M149 188 C154 177 176 175 186 193 C179 202 156 202 149 188 Z" fill={C.white} />
            <path d="M149 188 C154 177 176 175 186 193 C176 183 158 182 149 188 Z" fill={C.skinDeep} opacity={0.35} />
        </>
    );
}

/** `closed` shuts the eyes for a blink and leaves the rest of the face as it is. */
export function Portrait({ expression, closed }: { expression: Expression; closed: boolean }) {
    const id = useId();
    const look = expression === "look" ? [3.6, -2] : expression === "think" ? [3, -3] : [0, 0];
    const shut = closed || expression === "happy";
    const lift = expression === "think" ? -5 : expression === "grin" || expression === "happy" ? -2.5 : 0;
    const iris = (x: number) => (
        <g transform={`translate(${x + look[0]} ${188.5 + look[1]})`}>
            <circle r={9.6} fill={C.iris} />
            <circle r={6.4} fill={C.pupil} />
            <circle cx={3.2} cy={-3.8} r={2.5} fill={C.white} />
            <circle cx={-3} cy={3.2} r={1.2} fill={C.white} opacity={0.75} />
        </g>
    );
    const eyeShape = "M149 188 C154 177 176 175 186 193 C179 202 156 202 149 188 Z";
    const brow = "M143 172 C149 162 166 158 186 167 C187 169 187 171 186 173 C171 167 156 167 143 172 Z";

    return (
        <svg viewBox="42 32 316 368" className="block h-auto w-full" aria-hidden="true">
            {/* hair behind the head */}
            <path d="M134 120 C122 150 128 190 142 206 L258 206 C272 190 278 150 266 120 Z" fill={C.hairDark} />

            {/* hood behind the neck */}
            <path d="M200 286 C160 286 128 304 120 336 L280 336 C272 304 240 286 200 286 Z" fill={C.hoodieInside} />

            {/* neck */}
            <path
                d="M172 296 C170 314 162 321 150 325 L160 358 L240 358 L250 325 C238 321 230 314 228 296 Z"
                fill={C.skin}
            />
            <path d="M172 250 L172 318 C172 338 186 348 200 348 C214 348 228 338 228 318 L228 250 Z" fill={C.skin} />
            <path
                d="M172 254 L228 254 L228 282 C219 296 209 301 200 301 C191 301 181 296 172 282 Z"
                fill={C.skinShade}
            />

            {/* T-shirt and hoodie */}
            <path
                d="M158 322 C166 346 184 356 200 356 C216 356 234 346 242 322 L262 340 L250 420 L150 420 L138 340 Z"
                fill={C.tee}
            />
            <path
                d="M158 322 C166 346 184 356 200 356 C216 356 234 346 242 322 L247 326 C239 352 217 363 200 363 C183 363 161 352 153 326 Z"
                fill={C.teeDark}
            />
            {[undefined, mirror].map((t) => (
                <g key={t ?? "left"} transform={t}>
                    <path
                        d="M150 316 C104 330 62 340 44 372 C36 388 33 404 32 420 L178 420 C176 396 164 366 146 340 Z"
                        fill={C.hoodie}
                    />
                    <path d="M76 420 C77 400 80 386 86 372 C87 388 84 404 83 420 Z" fill={C.hoodieDark} />
                    <path
                        d="M158 296 C136 300 118 314 112 338 C108 352 120 362 134 374 C152 390 166 404 172 420 L182 420 C182 396 168 366 152 344 C144 332 148 312 158 296 Z"
                        fill={C.hoodie}
                    />
                    <path
                        d="M112 338 C108 352 120 362 134 374 C152 390 166 404 172 420 L164 420 C156 404 142 392 126 379 C110 366 104 354 112 338 Z"
                        fill={C.hoodieDark}
                    />
                    <path
                        d="M158 296 C136 300 118 314 112 338 C122 322 134 314 144 312 C140 326 142 338 150 350 C146 330 150 312 158 296 Z"
                        fill={C.hoodieDark}
                    />
                    <path d="M168 380 C164 392 163 404 164 420 L170 420 C169 404 170 394 173 384 Z" fill={C.cord} />
                    <circle cx={170} cy={380} r={3.4} fill={C.hoodieDark} />
                </g>
            ))}

            {/* ears */}
            {[undefined, mirror].map((t) => (
                <g key={t ?? "left"} transform={t}>
                    <path d="M142 180 C131 167 116 172 116 188 C116 206 129 225 144 222 Z" fill={C.skin} />
                    <path
                        d="M136 186 C130 178 122 181 124 190 M132 192 C127 196 129 204 134 206"
                        fill="none"
                        stroke={C.line}
                        strokeWidth={1.6}
                        strokeLinecap="round"
                    />
                    <path
                        d="M143 190 L143 222 C139 222 136 220 133 217 C138 210 140 200 143 190 Z"
                        fill={C.skinShade}
                    />
                </g>
            ))}

            {/* face */}
            <path
                d="M137 130 L137 196 C138 227 150 247 171 264 C182 273 191 277 200 277 C209 277 218 273 229 264 C250 247 262 227 263 196 L263 130 C263 92 137 92 137 130 Z"
                fill={C.skin}
            />

            {/* nose */}
            <path d="M190 215 C194 211 206 211 210 215 C206 220 194 220 190 215 Z" fill={C.skinDeep} opacity={0.75} />
            <path
                d="M185 208 C181 213 185 219 191 217 M215 208 C219 213 215 219 209 217"
                fill="none"
                stroke={C.line}
                strokeWidth={1.7}
                strokeLinecap="round"
            />

            {/* mouth */}
            {expression === "grin" || expression === "happy" ? (
                <>
                    <path
                        d="M178 238 C190 241 210 241 222 238 C219 251 210 256 200 256 C190 256 181 251 178 238 Z"
                        fill="#6d2a24"
                    />
                    <path
                        d="M181 239 C191 242 209 242 219 239 C218 243 216 245 214 246 C205 248 195 248 186 246 C184 245 182 243 181 239 Z"
                        fill={C.white}
                    />
                </>
            ) : (
                <>
                    <path
                        d="M183.5 242 C192 245.5 208 245.5 216.5 242 C212 250.5 206 252.5 200 252.5 C194 252.5 188 250.5 183.5 242 Z"
                        fill={C.lip}
                    />
                    <path
                        d="M176.5 237.5 C188 245 212 245 224 236.5"
                        fill="none"
                        stroke={C.line}
                        strokeWidth={2}
                        strokeLinecap="round"
                    />
                </>
            )}

            {/* eyes */}
            <defs>
                <clipPath id={`${id}l`}>
                    <path d={eyeShape} />
                </clipPath>
                <clipPath id={`${id}r`}>
                    <path d={eyeShape} transform={mirror} />
                </clipPath>
            </defs>
            {[undefined, mirror].map((t) => (
                <g key={t ?? "left"} transform={t}>
                    <Eye expression={shut ? "happy" : expression} />
                </g>
            ))}
            {!shut && (
                <>
                    <g clipPath={`url(#${id}l)`}>{iris(168)}</g>
                    <g clipPath={`url(#${id}r)`}>{iris(232)}</g>
                    {[undefined, mirror].map((t) => (
                        <g key={t ?? "left"} transform={t}>
                            <path
                                d="M147 187.5 C153 174.5 177 173 187 194 C177 179.5 158 178 150.5 187 Z"
                                fill={C.hairDark}
                            />
                            <path
                                d="M152 178 C160 171 174 171 181 178"
                                fill="none"
                                stroke={C.skinDeep}
                                strokeWidth={1.3}
                                strokeLinecap="round"
                            />
                        </g>
                    ))}
                </>
            )}

            {/* brows */}
            <path d={brow} fill={C.hair} transform={`translate(0 ${lift * 0.4})`} />
            <path d={brow} fill={C.hair} transform={`${mirror} translate(0 ${lift})`} />

            {/* shadow of the hair on the forehead */}
            <path
                d="M138 180 C141 162 148 156 156 160 C176 160 192 150 199 136 C206 150 220 158 240 161 C252 158 259 164 262 180 L263 130 L137 130 Z"
                fill={C.skinShade}
            />

            {/* hair */}
            <path
                d="M138 204 C134 189 127 178 124 164 C115 152 110 132 118 115 C111 117 104 115 99 110 C110 108 116 101 121 92 C128 66 152 48 180 47 C194 37 218 38 230 49 C254 50 274 67 280 91 C286 98 294 101 302 98 C299 107 291 113 283 114 C291 133 286 152 275 164 C272 178 266 189 262 204 C260 184 257 168 251 153 C236 151 226 143 221 131 C221 142 226 151 235 157 C214 155 202 143 198 127 C188 145 172 154 151 155 C144 168 140 186 138 204 Z"
                fill={C.hair}
            />
            <path
                d="M198 127 C188 145 172 154 151 155 C144 168 140 186 138 204 C135 180 138 160 145 146 C166 146 186 134 196 104 C198 112 199 120 198 127 Z"
                fill={C.hairDark}
            />
            <path
                d="M221 131 C221 142 226 151 235 157 C214 155 202 143 198 127 C198 118 197 111 196 104 C202 120 210 128 221 131 Z"
                fill={C.hairDark}
            />
            <path
                d="M251 153 C257 168 260 184 262 204 C265 180 262 160 255 146 C244 142 234 134 228 122 C230 134 239 147 251 153 Z"
                fill={C.hairDark}
            />
            <path
                d="M196 104 C194 84 202 66 222 58 C212 72 208 88 212 106 C206 108 200 108 196 104 Z"
                fill={C.hairDark}
            />
            <path
                d="M136 104 C142 82 158 68 180 64 C164 76 152 90 148 110 C143 110 139 108 136 104 Z"
                fill={C.hairLight}
            />
            <path d="M238 66 C254 72 264 84 266 102 C258 90 248 82 236 78 Z" fill={C.hairLight} />
        </svg>
    );
}
