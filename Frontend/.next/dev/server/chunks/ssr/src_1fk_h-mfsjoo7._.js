(()=>{"use strict";module.exports=["[project]/src/components/fan-gallery.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FanGallery",
    ()=>FanGallery,
    "fanMotionDefaults",
    ()=>fanMotionDefaults
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/fan-layout.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$playback$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/fan-playback.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const fanMotionDefaults = {
    entrance: 'stack',
    radius: 18,
    speed: 0.7,
    stagger: 0.09,
    bounce: 0.35,
    hoverSpeed: 0.28
};
const FanGallery = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(function FanGallery({ items, entrance = fanMotionDefaults.entrance, cardWidth = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanDefaults"].cardWidth, aspectRatio = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanDefaults"].aspectRatio, spacing = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanDefaults"].spacing, curve = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanDefaults"].curve, tilt = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanDefaults"].tilt, lift = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanDefaults"].lift, spread = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanDefaults"].spread, stackFrom = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanDefaults"].stackFrom, radius = fanMotionDefaults.radius, speed = fanMotionDefaults.speed, stagger = fanMotionDefaults.stagger, bounce = fanMotionDefaults.bounce, hoverSpeed = fanMotionDefaults.hoverSpeed, title = '', subtitle = '', showTitle = false, trigger = 'scroll', viewportStart = 75, viewportStartUp, once = true, ariaLabel = 'Fan gallery', onLayout, className = '', style }, ref) {
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null), stage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cards = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const playback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pending = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useImperativeHandle"])(ref, ()=>{
        const dispatch = (action)=>{
            pending.current = action;
            playback.current?.dispatch(action);
        };
        return {
            play: ()=>dispatch('play'),
            reset: ()=>dispatch('reset'),
            finish: ()=>dispatch('finish'),
            replay: ()=>dispatch('play')
        };
    }, []);
    const motionOptions = {
        entrance,
        cardWidth,
        aspectRatio,
        spacing,
        curve,
        tilt,
        lift,
        spread,
        stackFrom,
        radius,
        speed,
        stagger,
        bounce,
        hoverSpeed,
        trigger,
        viewportStart,
        viewportStartUp,
        once
    };
    const latest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(motionOptions);
    latest.current = motionOptions;
    const layoutCallback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(onLayout);
    layoutCallback.current = onLayout;
    // The controller holds the card nodes, so it is recreated whenever a card
    // element is replaced (a new count, or a card switching between button and
    // link), and when the trigger or heading change; every other prop updates
    // it in place without restarting anything.
    const cardKinds = items.map((item)=>item.href ? 'a' : 'b').join('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const element = root.current, field = stage.current;
        if (!element || !field || !items.length) return;
        const nodes = cards.current.slice(0, items.length).filter((node)=>!!node);
        const controller = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$playback$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createFanPlayback"])(element, field, nodes, latest.current, pending, (info)=>layoutCallback.current?.(info));
        playback.current = controller;
        return ()=>{
            controller.destroy();
            playback.current = null;
        };
    }, [
        cardKinds,
        showTitle,
        title,
        subtitle,
        trigger,
        viewportStart,
        viewportStartUp,
        once
    ]);
    const optionsKey = JSON.stringify(motionOptions);
    const appliedKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(optionsKey);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (appliedKey.current === optionsKey) return;
        appliedKey.current = optionsKey;
        playback.current?.update(latest.current);
    }, [
        optionsKey
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: root,
        className: `fan-gallery ${className}`,
        style: style,
        "aria-label": ariaLabel,
        children: [
            showTitle && (title || subtitle) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "fan-gallery-heading",
                children: [
                    title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/fan-gallery.tsx",
                        lineNumber: 172,
                        columnNumber: 21
                    }, this),
                    subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: subtitle
                    }, void 0, false, {
                        fileName: "[project]/src/components/fan-gallery.tsx",
                        lineNumber: 173,
                        columnNumber: 24
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/fan-gallery.tsx",
                lineNumber: 171,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: stage,
                className: "fan-gallery-stage",
                onPointerMove: (event)=>{
                    if (event.pointerType === 'touch') return;
                    playback.current?.point(event.clientX, event.clientY);
                },
                onPointerLeave: ()=>{
                    const focused = cards.current.findIndex((node)=>node === document.activeElement);
                    playback.current?.activate(focused);
                },
                onBlur: (event)=>{
                    if (!event.currentTarget.contains(event.relatedTarget)) playback.current?.activate(-1);
                },
                children: items.map((item, i)=>{
                    const props = {
                        className: 'fan-gallery-card',
                        ref: (node)=>{
                            cards.current[i] = node;
                        },
                        'aria-label': item.alt || `Image ${i + 1}`,
                        onFocus: ()=>playback.current?.activate(i),
                        onKeyDown: (event)=>{
                            const next = event.key === 'ArrowRight' ? (i + 1) % items.length : event.key === 'ArrowLeft' ? (i - 1 + items.length) % items.length : event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : -1;
                            if (next >= 0) {
                                event.preventDefault();
                                cards.current[next]?.focus({
                                    preventScroll: true
                                });
                            }
                            if (event.key === 'Escape') {
                                playback.current?.activate(-1);
                                event.currentTarget instanceof HTMLElement && event.currentTarget.blur();
                            }
                        }
                    };
                    const body = item.content ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fan-gallery-card-content",
                        children: item.content
                    }, void 0, false, {
                        fileName: "[project]/src/components/fan-gallery.tsx",
                        lineNumber: 222,
                        columnNumber: 13
                    }, this) : item.src ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: item.src,
                        alt: item.alt,
                        draggable: false,
                        loading: "lazy",
                        decoding: "async",
                        referrerPolicy: "no-referrer"
                    }, void 0, false, {
                        fileName: "[project]/src/components/fan-gallery.tsx",
                        lineNumber: 224,
                        columnNumber: 13
                    }, this) : null;
                    return item.href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        ...props,
                        href: item.href,
                        children: body
                    }, i, false, {
                        fileName: "[project]/src/components/fan-gallery.tsx",
                        lineNumber: 234,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ...props,
                        type: "button",
                        onClick: ()=>playback.current?.activate(i),
                        children: body
                    }, i, false, {
                        fileName: "[project]/src/components/fan-gallery.tsx",
                        lineNumber: 238,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/fan-gallery.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/fan-gallery.tsx",
        lineNumber: 164,
        columnNumber: 5
    }, this);
});
}),"[project]/src/components/fan-layout.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fanDefaults",
    ()=>fanDefaults,
    "fanLayer",
    ()=>fanLayer,
    "fanLayout",
    ()=>fanLayout,
    "fanOverlaps",
    ()=>fanOverlaps,
    "fanPose",
    ()=>fanPose,
    "fanSlot",
    ()=>fanSlot
]);
const fanDefaults = {
    cardWidth: 162,
    aspectRatio: 0.8,
    spacing: 0.69,
    curve: 0.14,
    tilt: 14.5,
    lift: 42,
    spread: 0.2,
    stackFrom: 'left'
};
const clamp = (n, lo, hi)=>Math.min(hi, Math.max(lo, n));
const radians = Math.PI / 180;
/** Resting pose of card `index`, relative to the middle of the fan (y down). */ function restPose(index, count, options) {
    const width = options.cardWidth, height = width / options.aspectRatio;
    const middle = (count - 1) / 2;
    const offset = index - middle;
    const share = offset / Math.max(1, middle); // -1 … 1 from the left edge to the right edge
    return {
        x: offset * Math.max(0, options.spacing) * width,
        y: Math.max(0, options.curve) * height * share * share,
        rotation: options.tilt * share
    };
}
// Allocation-free polygon scratch for the clearance test.
const leftX = new Float64Array(4), leftY = new Float64Array(4), rightX = new Float64Array(4), rightY = new Float64Array(4);
const signs = [
    [
        -1,
        -1
    ],
    [
        1,
        -1
    ],
    [
        1,
        1
    ],
    [
        -1,
        1
    ]
];
function corners(pose, width, height, xs, ys) {
    const cos = Math.cos(pose.rotation * radians), sin = Math.sin(pose.rotation * radians);
    for(let k = 0; k < 4; k++){
        const dx = signs[k][0] * width / 2, dy = signs[k][1] * height / 2;
        xs[k] = pose.x + dx * cos - dy * sin;
        ys[k] = pose.y + dx * sin + dy * cos;
    }
}
/** Rightmost (side 1) or leftmost (side -1) point of a quad on the line y. */ function edgeAt(xs, ys, y, side) {
    let best = side > 0 ? -Infinity : Infinity;
    for(let k = 0; k < 4; k++){
        const j = k + 1 & 3;
        const ay = ys[k], by = ys[j];
        if ((ay - y) * (by - y) > 0 || ay === by) continue;
        const x = xs[k] + (y - ay) / (by - ay) * (xs[j] - xs[k]);
        best = side > 0 ? Math.max(best, x) : Math.min(best, x);
    }
    return best;
}
/**
 * How far the `right` card overlaps into the `left` card horizontally, over
 * every height where both exist (negative when they are already apart).
 * Both edges are piecewise linear in y, so checking the vertex heights and
 * the shared top and bottom is exact.
 */ function overlapWidth(left, right, width, height) {
    corners(left, width, height, leftX, leftY);
    corners(right, width, height, rightX, rightY);
    const top = Math.max(Math.min(...leftY), Math.min(...rightY));
    const bottom = Math.min(Math.max(...leftY), Math.max(...rightY));
    if (top >= bottom) return -Infinity;
    let overlap = -Infinity;
    const check = (y)=>{
        if (y < top || y > bottom) return;
        const a = edgeAt(leftX, leftY, y, 1), b = edgeAt(rightX, rightY, y, -1);
        if (Number.isFinite(a) && Number.isFinite(b)) overlap = Math.max(overlap, a - b);
    };
    check(top);
    check(bottom);
    for(let k = 0; k < 4; k++){
        check(leftY[k]);
        check(rightY[k]);
    }
    return overlap;
}
/**
 * Side shifts for every possible active card, computed once per options
 * object: each side slides as one piece so the active card overlaps nothing
 * (outer cards can tilt farther into its space than the nearest one), then
 * opens `spread` more so the gap is always visible.
 */ const shiftCache = new WeakMap();
function sideShifts(count, options) {
    const cached = shiftCache.get(options);
    if (cached && cached.count === count) return cached;
    const width = options.cardWidth, height = width / options.aspectRatio;
    const gap = Math.max(0, options.spread) * width;
    const left = new Float64Array(count), right = new Float64Array(count);
    for(let active = 0; active < count; active++){
        const lifted = {
            ...restPose(active, count, options),
            rotation: 0
        };
        lifted.y -= options.lift;
        let l = 0, r = 0;
        for(let i = 0; i < count; i++){
            if (i === active) continue;
            const pose = restPose(i, count, options);
            if (i > active) r = Math.max(r, overlapWidth(lifted, pose, width, height));
            else l = Math.max(l, overlapWidth(pose, lifted, width, height));
        }
        left[active] = l + gap;
        right[active] = r + gap;
    }
    const result = {
        count,
        left,
        right
    };
    shiftCache.set(options, result);
    return result;
}
function fanPose(index, count, options, active = -1) {
    const pose = restPose(index, count, options);
    if (active < 0 || active >= count) return pose;
    if (index === active) return {
        x: pose.x,
        y: pose.y - options.lift,
        rotation: 0
    };
    const shifts = sideShifts(count, options);
    pose.x += index > active ? shifts.right[active] : -shifts.left[active];
    return pose;
}
function fanSlot(t, count) {
    return clamp(Math.floor(clamp(t, 0, 0.9999) * count), 0, Math.max(0, count - 1));
}
function fanLayer(index, count, options) {
    return options.stackFrom === 'right' ? index : count - 1 - index;
}
function fanOverlaps(count, options) {
    if (count < 2) return false;
    const width = options.cardWidth, height = width / options.aspectRatio;
    for(let i = 1; i < count; i++)if (overlapWidth(restPose(i - 1, count, options), restPose(i, count, options), width, height) > 0) return true;
    return false;
}
/** Half-extents of a rotated card. */ function extents(rotation, width, height) {
    const c = Math.abs(Math.cos(rotation * radians)), s = Math.abs(Math.sin(rotation * radians));
    return {
        x: (c * width + s * height) / 2,
        y: (s * width + c * height) / 2
    };
}
function fanLayout(availableWidth, count, input) {
    const width = Math.max(40, input.cardWidth), aspectRatio = clamp(input.aspectRatio, 0.3, 3), height = width / aspectRatio;
    const padding = 16;
    const available = Math.max(1, availableWidth - padding * 2);
    const middle = (count - 1) / 2;
    // Each card reaches |offset|·spacing·width + its rotated half-width; the
    // largest spacing that fits is the smallest of those per-card solutions.
    const requested = Math.max(0, input.spacing);
    let spacing = requested;
    for(let i = 0; i < count; i++){
        const offset = Math.abs(i - middle);
        if (!offset) continue;
        const edge = extents(input.tilt * ((i - middle) / Math.max(1, middle)), width, height).x;
        spacing = Math.min(spacing, (available / 2 - edge) / (offset * width));
    }
    spacing = clamp(spacing, requested * 0.4, requested);
    const options = {
        ...input,
        cardWidth: width,
        aspectRatio,
        spacing
    };
    let half = 1, top = 0, restTop = Infinity, bottom = 0;
    for(let i = 0; i < count; i++){
        const pose = restPose(i, count, options);
        const e = extents(pose.rotation, width, height);
        half = Math.max(half, Math.abs(pose.x) + e.x);
        restTop = Math.min(restTop, pose.y - e.y);
        top = Math.min(top, pose.y - e.y, pose.y - options.lift - height / 2);
        bottom = Math.max(bottom, pose.y + e.y);
    }
    if (!count) restTop = 0;
    const fit = Math.min(1, available / (half * 2));
    return {
        fit,
        width: width * fit,
        height: height * fit,
        /** Middle of the fan inside the stage, in pixels. */ originX: availableWidth / 2,
        originY: -top * fit + padding,
        stageHeight: (bottom - top) * fit + padding * 2,
        /** Vertical band of the resting cards inside the stage (hover hit area). */ bandTop: padding + (restTop - top) * fit,
        bandBottom: padding + (bottom - top) * fit,
        /** Effective spacing after fitting (equal to the request when it fits). */ spacing,
        options
    };
}
}),"[project]/src/components/fan-motion.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createFanMotion",
    ()=>createFanMotion,
    "fanSettleTime",
    ()=>fanSettleTime,
    "fanSpring",
    ()=>fanSpring
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/fan-layout.ts [app-ssr] (ecmascript)");
;
function fanSpring(time, speed, bounce) {
    if (time <= 0) return 0;
    const zeta = 1 - 0.68 * Math.max(0, Math.min(1, bounce));
    const omega = 6.6 / Math.max(0.05, speed);
    if (zeta >= 0.999) return 1 - (1 + omega * time) * Math.exp(-omega * time);
    const damped = omega * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * omega * time) * (Math.cos(damped * time) + zeta * omega / damped * Math.sin(damped * time));
}
function fanSettleTime(speed, bounce) {
    const zeta = 1 - 0.68 * Math.max(0, Math.min(1, bounce));
    const omega = 6.6 / Math.max(0.05, speed);
    const tolerance = 1e-3;
    if (zeta >= 0.999) {
        // (1 + ωt)·e^(−ωt) = tolerance, solved by fixed-point iteration.
        let t = Math.log(1 / tolerance) / omega;
        for(let i = 0; i < 8; i++)t = (Math.log(1 + omega * t) + Math.log(1 / tolerance)) / omega;
        return t;
    }
    // Underdamped envelope: e^(−ζωt) / √(1 − ζ²).
    return Math.log(1 / (tolerance * Math.sqrt(1 - zeta * zeta))) / (zeta * omega);
}
const radians = Math.PI / 180;
/** Exact critically damped follow (frame-rate independent). */ function follow(state, target, omega, dt) {
    const decay = Math.exp(-omega * dt);
    const change = state.x - target;
    const lag = (state.v + omega * change) * dt;
    state.x = target + (change + lag) * decay;
    state.v = (state.v - omega * lag) * decay;
}
function createFanMotion(surface, initial, reduced, onLayout) {
    const { stage, cards, heading } = surface;
    const count = cards.length;
    const root = stage.closest('.fan-gallery');
    let options = initial;
    let layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanLayout"])(stage.clientWidth, count, options);
    let measuredWidth = -1;
    // Entrance order follows the front side for every entrance.
    let rank = [];
    let length = 0;
    const derive = ()=>{
        rank = cards.map((_, i)=>options.stackFrom === 'right' ? count - 1 - i : i);
        length = (count - 1) * Math.max(0, options.stagger) + fanSettleTime(options.speed, options.bounce);
    };
    derive();
    // Entrance clock: null before play; Infinity once finished.
    let time = null;
    let started = 0;
    let onComplete = null;
    // Hover: one active card; each card follows its own offset from rest with
    // a critically damped spring (x, y, rotation), so every card travels a
    // clear, independent path and nothing passes through an in-between state.
    let active = -1;
    const offsets = cards.map(()=>({
            x: {
                x: 0,
                v: 0
            },
            y: {
                x: 0,
                v: 0
            },
            r: {
                x: 0,
                v: 0
            },
            tx: 0,
            ty: 0,
            tr: 0
        }));
    const retarget = ()=>{
        for(let i = 0; i < count; i++){
            const rest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanPose"])(i, count, layout.options);
            const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanPose"])(i, count, layout.options, active);
            const o = offsets[i];
            o.tx = (target.x - rest.x) * layout.fit;
            o.ty = (target.y - rest.y) * layout.fit;
            o.tr = target.rotation - rest.rotation;
        }
    };
    const snap = ()=>{
        for (const o of offsets){
            o.x.x = o.tx;
            o.y.x = o.ty;
            o.r.x = o.tr;
            o.x.v = o.y.v = o.r.v = 0;
        }
    };
    let frame = 0;
    let last = 0;
    const written = cards.map(()=>({
            transform: '',
            z: -1,
            opacity: -1
        }));
    let headingOpacity = -1;
    /**
   * Pose of card i at entrance progress p (0 = start, 1 = in the fan).
   * `carried` is the undelayed progress shared by the whole deck.
   */ const place = (i, progress, carried)=>{
        const fit = layout.fit;
        const final = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanPose"])(i, count, layout.options);
        let x = final.x * fit, y = final.y * fit, rotation = final.rotation, rotateY = 0, opacity = 1;
        const p = progress;
        if (p < 1 || p > 1) {
            const h = layout.height;
            // Arcs travel around a virtual pivot below the fan.
            const pivot = h * 3.2;
            const polar = (px, py)=>({
                    angle: Math.atan2(px, pivot - py) / radians,
                    reach: Math.hypot(px, pivot - py)
                });
            const fromPolar = (angle, reach)=>{
                x = Math.sin(angle * radians) * reach;
                y = pivot - Math.cos(angle * radians) * reach;
            };
            const side = options.stackFrom === 'right' ? 1 : -1;
            if (options.entrance === 'stack') {
                // A closed stack opens like a swatch book: every card pivots from the
                // middle to its own place, with no lift or slide.
                const end = polar(x, y);
                fromPolar(end.angle * p, end.reach);
                rotation *= p;
            } else if (options.entrance === 'deal') {
                // Thrown from a deck beside the stage, along an arc, with a spin.
                const startX = side * (layout.originX + layout.width * 1.2);
                const startY = layout.stageHeight - layout.originY + h * 0.4;
                const controlX = (startX + x) / 2;
                const controlY = Math.min(startY, y) - h * 0.9;
                const q = 1 - p;
                x = q * q * startX + 2 * q * p * controlX + p * p * x;
                y = q * q * startY + 2 * q * p * controlY + p * p * y;
                rotation = side * -75 + (rotation - side * -75) * p;
            } else if (options.entrance === 'circular' || options.entrance === 'deck') {
                // Along the pivot circle from beyond the front side; rotation follows
                // the angle travelled.
                const start = side * 100;
                const end = polar(x, y);
                let angle;
                if (options.entrance === 'circular') angle = start + (end.angle - start) * p;
                else {
                    // The closed deck travels together behind its leading card and
                    // unfolds card by card as it arrives.
                    const lead = options.stackFrom === 'right' ? count - 1 : 0;
                    const leadPose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanPose"])(lead, count, layout.options);
                    const leadAngle = polar(leadPose.x * fit, leadPose.y * fit).angle;
                    const open = Math.max(0, Math.min(1, (p - 0.55) / 0.45));
                    const unfold = open * open * (3 - 2 * open);
                    angle = start + (leadAngle - start) * carried + (end.angle - leadAngle) * unfold;
                }
                fromPolar(angle, end.reach);
                rotation += angle - end.angle;
            } else if (options.entrance === 'rise') {
                // Rises from below the stage into its slot, settling with the spring.
                const startY = layout.stageHeight - layout.originY + h * 0.9;
                const wobble = i * 37 % 11 - 5;
                y = startY + (y - startY) * p;
                rotation = rotation + wobble * 4 * (1 - p);
            } else {
                // Turns from edge-on to face, in place.
                rotateY = 90 * (1 - p);
                opacity = Math.max(0, Math.min(1, p * 3));
            }
        }
        // Hover offsets ride on top of the entrance, so hover responds at any time.
        const o = offsets[i];
        return {
            x: x + o.x.x,
            y: y + o.y.x,
            rotation: rotation + o.r.x,
            rotateY,
            opacity
        };
    };
    /** Paints every card, or only those flagged in `only` (others are unchanged). */ const render = (only)=>{
        const now = time;
        const carried = now === null ? 0 : now === Infinity ? 1 : fanSpring(now, options.speed, options.bounce);
        for(let i = 0; i < count; i++){
            if (only && !only[i]) continue;
            const delay = rank[i] * Math.max(0, options.stagger);
            const progress = now === null ? 0 : now === Infinity ? 1 : fanSpring(now - delay, options.speed, options.bounce);
            const pose = place(i, progress, carried);
            const left = layout.originX + pose.x - layout.width / 2;
            const top = layout.originY + pose.y - layout.height / 2;
            // Each card carries its own perspective, so it is flattened on its own
            // and z-index alone decides overlap: cards never intersect in depth.
            const transform = `translate(${left.toFixed(2)}px,${top.toFixed(2)}px) rotate(${pose.rotation.toFixed(3)}deg)` + (pose.rotateY ? ` perspective(1400px) rotateY(${pose.rotateY.toFixed(2)}deg)` : '');
            // Stable, unique layers: the active card in front, the rest in resting order.
            const z = 1 + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanLayer"])(i, count, layout.options) + (i === active ? count : 0);
            const cache = written[i];
            const style = cards[i].style;
            if (cache.transform !== transform) style.transform = cache.transform = transform;
            if (cache.z !== z) style.zIndex = String(cache.z = z);
            const opacity = Math.round(pose.opacity * 1000) / 1000;
            if (cache.opacity !== opacity) style.opacity = String(cache.opacity = opacity);
        }
        if (heading) {
            const opacity = now === null ? 0 : now === Infinity ? 1 : Math.min(1, Math.max(0, now / (options.speed * 0.8)));
            if (opacity !== headingOpacity) heading.style.opacity = String(headingOpacity = opacity);
        }
    };
    const settled = (state, target)=>Math.abs(state.x - target) < 0.02 && Math.abs(state.v) < 0.05;
    const cardMoving = (o)=>!settled(o.x, o.tx) || !settled(o.y, o.ty) || !settled(o.r, o.tr);
    const entering = ()=>time !== null && time !== Infinity;
    const moving = ()=>entering() || offsets.some(cardMoving);
    // Cards to repaint this frame when only hover springs move.
    const changed = new Uint8Array(count);
    let fullRepaint = true;
    const tick = (now)=>{
        frame = 0;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
        last = now;
        const omega = 6.6 / Math.max(0.05, options.hoverSpeed);
        changed.fill(0);
        for(let i = 0; i < count; i++){
            const o = offsets[i];
            if (!cardMoving(o)) continue;
            follow(o.x, o.tx, omega, dt);
            follow(o.y, o.ty, omega, dt);
            follow(o.r, o.tr, omega, dt);
            if (!cardMoving(o)) {
                o.x.x = o.tx;
                o.y.x = o.ty;
                o.r.x = o.tr;
                o.x.v = o.y.v = o.r.v = 0;
            }
            changed[i] = 1;
        }
        if (entering()) {
            time = (now - started) / 1000;
            if (time >= length) {
                time = Infinity;
                const done = onComplete;
                onComplete = null;
                done?.();
            }
            fullRepaint = true;
        }
        render(fullRepaint ? undefined : changed);
        fullRepaint = false;
        const still = !moving();
        setAnimating(!still);
        if (!still) frame = requestAnimationFrame(tick);
        else last = 0;
    };
    /**
   * While anything moves, cards may travel past the component's edges (an
   * overshooting spring is never cut); once everything settles, the edges
   * clip again. While a card is active, neighbors may also extend past the
   * sides (the fan is fitted at rest), so the component then only clips
   * vertically.
   */ let animating = false;
    const setAnimating = (on)=>{
        if (on === animating) return;
        animating = on;
        stage.classList.toggle('is-moving', on);
        root?.classList.toggle('is-animating', on);
    };
    const wake = ()=>{
        setAnimating(true);
        if (!frame) frame = requestAnimationFrame(tick);
    };
    const setActive = (next)=>{
        if (next === active) return false;
        if (active >= 0) cards[active]?.removeAttribute('aria-current');
        active = next;
        if (active >= 0) cards[active]?.setAttribute('aria-current', 'true');
        root?.classList.toggle('is-active', active >= 0);
        return true;
    };
    const relayout = ()=>{
        measuredWidth = stage.clientWidth;
        layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanLayout"])(stage.clientWidth, count, options);
        retarget();
        stage.style.height = `${layout.stageHeight}px`;
        const radius = Math.max(0, options.radius) * layout.fit;
        for (const card of cards){
            card.style.width = `${layout.width}px`;
            card.style.height = `${layout.height}px`;
            card.style.borderRadius = `${radius}px`;
        }
        onLayout?.({
            spacing: layout.spacing,
            requestedSpacing: Math.max(0, options.spacing),
            scale: layout.fit
        });
    };
    return {
        measure () {
            if (measuredWidth === stage.clientWidth) return false;
            relayout();
            snap();
            render();
            return true;
        },
        /**
     * Live option changes: geometry and timing update in place, hover
     * springs carry cards to their new targets, and a running entrance
     * continues. Nothing is recreated.
     */ update (next) {
            options = next;
            derive();
            relayout();
            fullRepaint = true;
            if (reduced.matches) {
                snap();
                render();
            } else {
                render();
                wake();
            }
        },
        /** Starting poses, before the entrance. */ reset () {
            time = null;
            onComplete = null;
            // Waiting cards (some start beyond the edges) stay clipped until play.
            if (!frame) setAnimating(false);
            render();
        },
        play (done) {
            time = 0;
            started = performance.now();
            last = 0;
            onComplete = done;
            render();
            wake();
        },
        finish () {
            time = Infinity;
            onComplete = null;
            if (!frame) setAnimating(false);
            render();
        },
        /** Select a card (keyboard, taps, pointer slots), or none with null. */ focusCard (index) {
            if (!setActive(index === null ? -1 : Math.round(index))) return;
            retarget();
            // Layers change for the old and new active cards only.
            fullRepaint = true;
            if (reduced.matches) {
                snap();
                render();
            } else wake();
        },
        /**
     * Hover by pointer: stable slots, one per card and centered on its
     * resting position, so a moving card never steals the pointer; only
     * inside the band the cards occupy (plus the active card's rise).
     */ focusPoint (clientX, clientY) {
            const box = stage.getBoundingClientRect();
            const y = clientY - box.top;
            const rise = active >= 0 ? Math.max(0, options.lift) * layout.fit : 0;
            if (y < layout.bandTop - rise - 8 || y > layout.bandBottom + 8) {
                this.focusCard(null);
                return;
            }
            const slot = Math.max(1e-3, layout.options.spacing * layout.options.cardWidth * layout.fit);
            const first = layout.originX + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanPose"])(0, count, layout.options).x * layout.fit - slot / 2;
            this.focusCard((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$layout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanSlot"])((clientX - box.left - first) / (slot * count), count));
        },
        cancel () {
            cancelAnimationFrame(frame);
            frame = 0;
            last = 0;
            onComplete = null;
            setAnimating(false);
        },
        destroy () {
            this.cancel();
            setActive(-1);
        }
    };
}
}),"[project]/src/components/fan-playback.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createFanPlayback",
    ()=>createFanPlayback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$viewport$2d$playback$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/viewport-playback.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$motion$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/fan-motion.ts [app-ssr] (ecmascript)");
;
;
;
function createFanPlayback(element, stage, cards, initial, pending, onLayout) {
    let options = initial;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$motion$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createFanMotion"])({
        stage,
        cards,
        heading: element.querySelector('.fan-gallery-heading')
    }, options, reduced, onLayout);
    let state = 'idle';
    let played = false;
    let ready = false;
    let disposed = false;
    let viewport;
    const setState = (next)=>{
        element.dataset.state = state = next;
    };
    const finish = ()=>{
        motion.cancel();
        motion.finish();
        setState('finished');
    };
    const reset = ()=>{
        if (reduced.matches) {
            finish();
            return;
        }
        motion.cancel();
        motion.reset();
        setState('idle');
    };
    const play = ()=>{
        if (disposed) return;
        played = true;
        viewport?.markPlayed();
        if (reduced.matches || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$motion$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanSettleTime"])(options.speed, options.bounce) <= 0) {
            finish();
            return;
        }
        motion.cancel();
        setState('playing');
        motion.play(()=>setState('finished'));
    };
    // Focus responds at any time, also while cards are arriving.
    const activate = (index)=>{
        if (state === 'idle') return;
        motion.focusCard(index < 0 ? null : index);
    };
    const point = (clientX, clientY)=>{
        if (state === 'idle') return;
        motion.focusPoint(clientX, clientY);
    };
    const update = (next)=>{
        options = next;
        motion.update(next);
    };
    const dispatch = (action)=>{
        if (!ready) {
            pending.current = action;
            return;
        }
        pending.current = null;
        if (action === 'play') play();
        else if (action === 'reset') reset();
        else finish();
    };
    const measure = ()=>{
        // Poses are recomputed from the new layout, even mid-entrance.
        if (!motion.measure()) return;
        element.dataset.ready = 'true';
    };
    measure();
    let resizeFrame;
    const resize = new ResizeObserver(()=>{
        if (resizeFrame !== undefined) return;
        resizeFrame = requestAnimationFrame(()=>{
            resizeFrame = undefined;
            if (!disposed) measure();
        });
    });
    resize.observe(stage);
    const onHover = ()=>{
        if (options.trigger === 'hover' && state !== 'playing') play();
    };
    const onFocus = (event)=>{
        if (!event.relatedTarget || !element.contains(event.relatedTarget)) onHover();
    };
    const onPointer = (event)=>{
        if (event.pointerType !== 'mouse') onHover();
    };
    const onMotionChange = ()=>{
        if (reduced.matches) finish();
    };
    element.addEventListener('pointerenter', onHover);
    element.addEventListener('focusin', onFocus);
    element.addEventListener('pointerdown', onPointer);
    reduced.addEventListener('change', onMotionChange);
    // A queued ref action survives StrictMode's discarded first effect.
    Promise.resolve().then(()=>{
        if (disposed) return;
        ready = true;
        if (pending.current) dispatch(pending.current);
        else if (reduced.matches) finish();
        else if (options.trigger === 'auto') play();
        else reset();
        if (options.trigger === 'scroll') {
            viewport = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$viewport$2d$playback$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createViewportPlayback"])(element, {
                viewportStart: options.viewportStart,
                viewportStartUp: options.viewportStartUp,
                once: options.once,
                played,
                play,
                reset,
                finish,
                isPlaying: ()=>state === 'playing'
            });
        }
    });
    const destroy = ()=>{
        disposed = true;
        viewport?.disconnect();
        resize.disconnect();
        if (resizeFrame !== undefined) cancelAnimationFrame(resizeFrame);
        reduced.removeEventListener('change', onMotionChange);
        element.removeEventListener('pointerenter', onHover);
        element.removeEventListener('focusin', onFocus);
        element.removeEventListener('pointerdown', onPointer);
        motion.destroy();
        delete element.dataset.state;
        delete element.dataset.ready;
    };
    return {
        dispatch,
        activate,
        point,
        update,
        destroy
    };
}
}),"[project]/src/components/landing/AliveEyes.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AliveEyes",
    ()=>AliveEyes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/eluntraLogic.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function AliveEyes({ excited = false, className = '' }) {
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [offset, setOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 0.8,
        y: 0.3
    });
    const lastMoveRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
        const prefersReduced = undefined;
        let rafId;
        function handleMouseMove(event) {
            lastMoveRef.current = Date.now();
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(()=>{
                const el = containerRef.current;
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const eyeCenterX = rect.left + rect.width / 2;
                const eyeCenterY = rect.top + rect.height / 2;
                const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["computeEyeOffset"])(event.clientX, event.clientY, eyeCenterX, eyeCenterY, 3.1);
                setOffset(next);
            });
        }
        // Subtle curious idle glance when user hasn't moved the pointer for 3.2s
        const idleTimer = undefined;
    }, []);
    const pupilRadius = excited ? 3.55 : 3.05;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: containerRef,
        "data-testid": "alive-eyes",
        "data-pupil-offset": `${offset.x},${offset.y}`,
        "aria-hidden": "true",
        className: `inline-flex shrink-0 items-center gap-[3px] select-none ${className}`,
        children: [
            0,
            1
        ].map((eyeIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: "15",
                height: "17",
                viewBox: "0 0 16 18",
                className: "overflow-visible",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    className: "animate-eyelid-blink",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                            cx: "8",
                            cy: "9",
                            rx: "6.9",
                            ry: "8.1",
                            className: "fill-white stroke-slate-900/20 dark:stroke-white/25",
                            strokeWidth: "0.9"
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/AliveEyes.tsx",
                            lineNumber: 83,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            style: {
                                transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
                                transition: 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "8",
                                    cy: "9.2",
                                    r: pupilRadius,
                                    className: "fill-[#050C16] transition-all duration-150"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/AliveEyes.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: 8 + 1.15,
                                    cy: 9.2 - 1.2,
                                    r: excited ? 1.15 : 0.95,
                                    className: excited ? 'fill-cyan-300' : 'fill-white'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/AliveEyes.tsx",
                                    lineNumber: 105,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/AliveEyes.tsx",
                            lineNumber: 92,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/AliveEyes.tsx",
                    lineNumber: 81,
                    columnNumber: 11
                }, this)
            }, eyeIndex, false, {
                fileName: "[project]/src/components/landing/AliveEyes.tsx",
                lineNumber: 74,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/landing/AliveEyes.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/CapabilityMarquee.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CapabilityMarquee",
    ()=>CapabilityMarquee
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const MARQUEE_ITEMS = [
    'Convert Image to PDF',
    'Merge PDF',
    'Compress PDF',
    'Reduce Video Size',
    'Word to PowerPoint',
    'Video to GIF',
    'Compress Image',
    'Extract Audio',
    'Presentation Covers',
    'Split PDF Pages'
];
function CapabilityMarquee() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-label": "Popular file conversions",
        className: "relative overflow-hidden border-y border-slate-200/80 bg-white/70 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#081322]/75",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "animate-eluntra-marquee flex items-center gap-8",
            children: [
                0,
                1
            ].map((dup)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex shrink-0 items-center gap-8 pr-8",
                    children: MARQUEE_ITEMS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "inline-flex items-center gap-8 font-display text-xs font-semibold tracking-[0.16em] text-slate-600 uppercase whitespace-nowrap dark:text-slate-300",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: item
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/CapabilityMarquee.tsx",
                                    lineNumber: 28,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#088395] dark:text-cyan-400",
                                    "aria-hidden": "true",
                                    children: "/"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/CapabilityMarquee.tsx",
                                    lineNumber: 29,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, `${dup}-${item}`, true, {
                            fileName: "[project]/src/components/landing/CapabilityMarquee.tsx",
                            lineNumber: 24,
                            columnNumber: 15
                        }, this))
                }, dup, false, {
                    fileName: "[project]/src/components/landing/CapabilityMarquee.tsx",
                    lineNumber: 22,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/landing/CapabilityMarquee.tsx",
            lineNumber: 20,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/landing/CapabilityMarquee.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/FlagshipWorkflow.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FlagshipWorkflow",
    ()=>FlagshipWorkflow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/eluntraData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$gallery$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/fan-gallery.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/ScrollReveal.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const TEAM_SAVINGS_CARD_ITEMS = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CUSTOMER_OUTCOMES"].map((item, idx)=>({
        alt: `${item.metric} — ${item.context} (${item.author}, ${item.organisation})`,
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[inherit] border border-slate-200/90 bg-white/95 p-[8cqw] text-left dark:border-white/15 dark:bg-[#0B172A]/95",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-hidden": "true",
                    className: "pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0A2239] via-[#088395] to-cyan-400 dark:from-cyan-500 dark:via-teal-400 dark:to-sky-400"
                }, void 0, false, {
                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                    lineNumber: 15,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-hidden": "true",
                    className: "pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#088395]/10 blur-2xl dark:bg-cyan-400/12"
                }, void 0, false, {
                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                    lineNumber: 19,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative z-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-mono text-[3.5cqw] font-medium tracking-wider text-slate-400 tabular-nums dark:text-slate-500",
                            children: [
                                "0",
                                idx + 1,
                                " / 0",
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CUSTOMER_OUTCOMES"].length
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 25,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-[2.5cqw] font-mono text-[8.4cqw] font-bold leading-[1.1] tracking-tight text-[#0A2239] tabular-nums dark:text-white",
                            children: item.metric
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 28,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-[2.2cqw] text-[4.1cqw] font-semibold leading-snug text-[#088395] dark:text-cyan-400",
                            children: item.context
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 31,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                            className: "mt-[4.8cqw] text-[4.35cqw] leading-[1.52] text-slate-600 dark:text-slate-300",
                            children: [
                                "“",
                                item.quote,
                                "”"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 34,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                    lineNumber: 24,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative z-10 mt-[4cqw] border-t border-slate-200/80 pt-[3.4cqw] text-[3.7cqw] leading-[1.42] text-slate-500 dark:border-white/10 dark:text-slate-400",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-semibold text-[#0A2239] dark:text-white",
                            children: item.author
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 40,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        ' ',
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            children: "·"
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 41,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        " ",
                        item.role,
                        ", ",
                        item.organisation
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                    lineNumber: 39,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
            lineNumber: 13,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }));
const SIMPLE_WORKFLOW_STEPS = [
    {
        id: 'w-1',
        number: '01',
        title: 'Upload Your File or Notes',
        subtitle: 'Word, PDF, images, or video',
        summary: 'Drop in a Word document, PDF report, images, or video clip—or paste your notes directly into the workspace. Eluntra detects your file format automatically.',
        highlights: [
            'Supports DOCX, PDF, JPG, PNG, WebP, and MP4',
            'Private encrypted upload'
        ],
        percent: 25
    },
    {
        id: 'w-2',
        number: '02',
        title: 'Pick Your Tool or Brand Style',
        subtitle: 'Templates & clear presets',
        summary: 'Choose a saved company PowerPoint template for slides, select compact or high-clarity presets for PDFs and videos, or apply your brand colours for flyers and covers.',
        highlights: [
            'Save your company PowerPoint master once',
            'Clear file size & quality choices'
        ],
        percent: 50
    },
    {
        id: 'w-3',
        number: '03',
        title: 'Review & Fine-Tune Live',
        subtitle: 'Instant visual preview',
        summary: 'Edit slide headlines, bullets, and presenter notes directly, inspect exact PDF or image file size reductions, and adjust layouts before exporting.',
        highlights: [
            'Live before-and-after file size metrics',
            'Reorder, duplicate, or edit any slide'
        ],
        percent: 75
    },
    {
        id: 'w-4',
        number: '04',
        title: 'Download & Share Immediately',
        subtitle: 'Ready-to-use files',
        summary: 'Export genuinely editable PowerPoint (.pptx) decks, email-ready PDFs, compressed videos, or crisp PNG graphics—and access every file later from your Workspace.',
        highlights: [
            'Zero watermarks on downloaded files',
            'Saved in your private project folders'
        ],
        percent: 100
    }
];
function FlagshipWorkflow({ onOpenWorkspace }) {
    const [activeIndex, setActiveIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const current = SIMPLE_WORKFLOW_STEPS[activeIndex];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "workflow",
        className: "scroll-mt-16 overflow-x-clip border-b border-slate-200/80 bg-[#F7FAFC] py-20 transition-colors dark:border-white/10 dark:bg-[#07101E] lg:py-24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-[1200px] px-4 sm:px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                    className: "flex flex-col justify-between gap-6 lg:flex-row lg:items-end",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-2xl",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-medium text-[#088395] dark:text-cyan-400",
                                    children: "03. How It Works"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                    lineNumber: 106,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-4xl",
                                    style: {
                                        textWrap: 'balance'
                                    },
                                    children: [
                                        "From raw file to finished deliverable,",
                                        ' ',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-slate-400 dark:text-slate-500",
                                            children: "in four simple steps."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>onOpenWorkspace('present'),
                            className: "group inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm font-semibold text-[#0A2239] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50 whitespace-nowrap shrink-0 cursor-pointer lg:self-auto",
                            children: [
                                "Try Present Studio",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    className: "h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                    lineNumber: 123,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                    delay: 80,
                    className: "mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col divide-y divide-slate-200/80 border-y border-slate-200/80 dark:divide-white/10 dark:border-white/10 lg:col-span-5",
                            children: SIMPLE_WORKFLOW_STEPS.map((step, idx)=>{
                                const isActive = idx === activeIndex;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setActiveIndex(idx),
                                    className: `flex items-center justify-between gap-4 px-4 py-4 text-left transition-colors cursor-pointer ${isActive ? 'bg-white/90 backdrop-blur-md dark:bg-white/[0.08]' : 'bg-transparent hover:bg-white/50 dark:hover:bg-white/[0.04]'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-baseline gap-3.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `font-mono text-xs font-semibold tabular-nums ${isActive ? 'text-[#088395] dark:text-cyan-400' : 'text-slate-400 dark:text-slate-500'}`,
                                                    children: [
                                                        step.number,
                                                        "."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                    lineNumber: 147,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: `text-sm font-semibold ${isActive ? 'text-[#0A2239] dark:text-white' : 'text-slate-700 dark:text-slate-300'}`,
                                                            children: step.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                            lineNumber: 157,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-0.5 text-xs text-slate-500 dark:text-slate-400",
                                                            children: step.subtitle
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                            lineNumber: 166,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                    lineNumber: 156,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 146,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-mono text-xs text-slate-400 tabular-nums dark:text-cyan-300",
                                            children: isActive ? `${step.percent}%` : ''
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 171,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, step.id, true, {
                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                    lineNumber: 136,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 132,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "glass-prism flex flex-col justify-between rounded-2xl border border-slate-200/80 p-7 dark:border-white/10 lg:col-span-7",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4 dark:border-white/10",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "font-mono text-xs text-[#088395] dark:text-cyan-400",
                                                            children: [
                                                                "Step ",
                                                                current.number,
                                                                " of 04 · ",
                                                                current.subtitle
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                            lineNumber: 183,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "mt-1 font-display text-2xl font-bold text-[#0A2239] dark:text-white",
                                                            children: current.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                            lineNumber: 186,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-xl font-semibold text-[#0A2239] tabular-nums dark:text-white",
                                                    children: [
                                                        current.percent,
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 181,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-full rounded-full bg-[#088395] transition-transform duration-200 origin-left dark:bg-cyan-400",
                                                style: {
                                                    transform: `scaleX(${current.percent / 100})`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                lineNumber: 196,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 195,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
                                            children: current.summary
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 202,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "mt-6 space-y-2.5 border-t border-slate-200/80 pt-5 dark:border-white/10",
                                            children: current.highlights.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "flex items-start gap-2 text-sm text-[#0A2239] dark:text-slate-100",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                            className: "mt-0.5 h-4 w-4 shrink-0 text-[#088395] dark:text-cyan-400",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                            lineNumber: 212,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: item
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                            lineNumber: 216,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, item, true, {
                                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                    lineNumber: 208,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 206,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                    lineNumber: 180,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-7 flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Works in every modern desktop and mobile browser"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 223,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    disabled: activeIndex === 0,
                                                    onClick: ()=>setActiveIndex((i)=>Math.max(0, i - 1)),
                                                    className: "rounded-lg border border-slate-300 bg-white px-3 py-1 font-medium text-slate-700 disabled:opacity-40 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 cursor-pointer disabled:cursor-not-allowed",
                                                    children: "Previous"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                    lineNumber: 225,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    disabled: activeIndex === SIMPLE_WORKFLOW_STEPS.length - 1,
                                                    onClick: ()=>setActiveIndex((i)=>Math.min(SIMPLE_WORKFLOW_STEPS.length - 1, i + 1)),
                                                    className: "rounded-lg bg-[#0A2239] px-3 py-1 font-medium text-white disabled:opacity-40 dark:bg-cyan-400 dark:text-[#050C16] cursor-pointer disabled:cursor-not-allowed",
                                                    children: "Next Step"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                                    lineNumber: 233,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 224,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                    lineNumber: 222,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 179,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                    lineNumber: 131,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    id: "team-savings",
                    className: "mt-16 border-t border-slate-200/80 pt-12 dark:border-white/10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-medium text-[#088395] dark:text-cyan-400",
                                            children: "What teams save with Eluntra"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 255,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "mt-1 font-display text-2xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-3xl",
                                            children: "Deliverables that ship faster across every department."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                            lineNumber: 258,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                    lineNumber: 254,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-slate-500 dark:text-slate-400",
                                    children: "Hover or use arrow keys to read each team outcome"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                    lineNumber: 262,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 253,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$fan$2d$gallery$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FanGallery"], {
                                items: TEAM_SAVINGS_CARD_ITEMS,
                                cardWidth: 304,
                                aspectRatio: 0.85,
                                spacing: 0.8,
                                curve: 0.14,
                                tilt: 12.5,
                                lift: 42,
                                spread: 0.18,
                                stackFrom: "left",
                                speed: 0.7,
                                stagger: 0.09,
                                bounce: 0.35,
                                hoverSpeed: 0.28,
                                radius: 18,
                                entrance: "stack",
                                trigger: "scroll",
                                viewportStart: 75,
                                once: true,
                                showTitle: false,
                                ariaLabel: "What teams save with Eluntra"
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                                lineNumber: 268,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                            lineNumber: 267,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
                    lineNumber: 249,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
            lineNumber: 103,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/landing/FlagshipWorkflow.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/Footer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-ssr] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/eluntraData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/seoTools.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const TOP_NAV_LINKS = [
    {
        label: 'Popular Tools',
        href: '#tools'
    },
    {
        label: 'Studios',
        href: '#modules'
    },
    {
        label: 'How It Works',
        href: '#workflow'
    },
    {
        label: 'Pricing',
        href: '#pricing'
    },
    {
        label: 'Contact',
        href: '#contact'
    }
];
const WORDMARK_LETTERS = 'Eluntra'.split('');
function KineticText({ label, accentClass = 'text-cyan-300' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "kinetic-roll",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "kinetic-roll-inner relative block",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "block",
                    children: label
                }, void 0, false, {
                    fileName: "[project]/src/components/landing/Footer.tsx",
                    lineNumber: 28,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    "aria-hidden": "true",
                    className: `absolute top-full left-0 block ${accentClass}`,
                    children: label
                }, void 0, false, {
                    fileName: "[project]/src/components/landing/Footer.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/landing/Footer.tsx",
            lineNumber: 27,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/landing/Footer.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
function Footer({ onLaunchTool, onOpenWorkspace }) {
    const footerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [revealed, setRevealed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [glowPos, setGlowPos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 50,
        active: false
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = footerRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') {
            setRevealed(true);
            return;
        }
        const observer = new IntersectionObserver((entries)=>{
            if (entries.some((entry)=>entry.isIntersecting)) {
                setRevealed(true);
                observer.disconnect();
            }
        }, {
            threshold: 0.08
        });
        observer.observe(el);
        return ()=>observer.disconnect();
    }, []);
    function handleWordmarkMove(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const xPct = Math.max(12, Math.min(88, (e.clientX - rect.left) / rect.width * 100));
        setGlowPos({
            x: xPct,
            active: true
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        ref: footerRef,
        className: "relative overflow-hidden border-t border-white/15 bg-[#040A14] text-slate-200 dark:bg-[#02050B]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col justify-between gap-4 border-b border-white/15 px-6 py-5 md:flex-row md:items-center md:px-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-x-7 gap-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#top",
                                className: "mr-2 inline-flex items-center gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ELUNTRA_LOGO_MARK"],
                                            alt: "Eluntra emblem",
                                            referrerPolicy: "no-referrer",
                                            className: "h-6 w-6 scale-125 object-contain"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/Footer.tsx",
                                            lineNumber: 80,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Footer.tsx",
                                        lineNumber: 79,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-display text-xs font-bold tracking-[0.18em] text-white uppercase",
                                        children: "ELUNTRA"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Footer.tsx",
                                        lineNumber: 87,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/Footer.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "Footer quick links",
                                className: "flex flex-wrap items-center gap-x-6 gap-y-2",
                                children: TOP_NAV_LINKS.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: link.href,
                                        className: "kinetic-underline py-1 text-sm font-medium text-white/80 transition-colors hover:text-white",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KineticText, {
                                            label: link.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/Footer.tsx",
                                            lineNumber: 99,
                                            columnNumber: 17
                                        }, this)
                                    }, link.href, false, {
                                        fileName: "[project]/src/components/landing/Footer.tsx",
                                        lineNumber: 94,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Footer.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>onOpenWorkspace('overview'),
                        className: "kinetic-underline inline-flex w-fit items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-white/[0.09] cursor-pointer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KineticText, {
                                label: "Launch Workspace"
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Footer.tsx",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                className: "h-4 w-4 text-cyan-300",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Footer.tsx",
                                lineNumber: 111,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing/Footer.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 divide-y divide-white/10 border-b border-white/15 md:grid-cols-2 md:divide-y-0 md:divide-x lg:grid-cols-4",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOL_CATEGORIES"].map((category, colIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col space-y-3 p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-8 md:p-10",
                        style: {
                            opacity: revealed ? 1 : 0,
                            transform: revealed ? 'translateY(0px)' : 'translateY(18px)',
                            transitionDelay: `${colIdx * 70}ms`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "font-display text-[11px] font-bold tracking-[0.18em] text-cyan-300 uppercase",
                                children: category
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Footer.tsx",
                                lineNumber: 127,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2.5 text-sm text-white/80",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOLS"].filter((tool)=>tool.category === category).map((tool)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: tool.slug,
                                            onClick: (e)=>{
                                                e.preventDefault();
                                                onLaunchTool(tool);
                                            },
                                            className: "inline-block transition-colors hover:text-white",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KineticText, {
                                                label: tool.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing/Footer.tsx",
                                                lineNumber: 141,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/Footer.tsx",
                                            lineNumber: 133,
                                            columnNumber: 19
                                        }, this)
                                    }, tool.id, false, {
                                        fileName: "[project]/src/components/landing/Footer.tsx",
                                        lineNumber: 132,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Footer.tsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this)
                        ]
                    }, category, true, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 118,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/landing/Footer.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onMouseMove: handleWordmarkMove,
                onMouseLeave: ()=>setGlowPos((prev)=>({
                            ...prev,
                            active: false
                        })),
                className: "group relative flex w-full items-end justify-center overflow-hidden border-b border-white/15 bg-[#02050A] pt-16 sm:pt-24 md:pt-28 lg:pt-32",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute inset-0 opacity-35",
                        style: {
                            backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)',
                            backgroundSize: '28px 28px'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "animate-eluntra-glow pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[62vw] rounded-full bg-gradient-to-t from-[#088395]/75 via-[#0EA5B7]/35 to-transparent blur-3xl transition-all duration-500 group-hover:opacity-85"
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute -bottom-20 h-80 w-[44vw] -translate-x-1/2 rounded-full bg-gradient-to-t from-cyan-400/55 via-[#088395]/30 to-transparent blur-3xl transition-opacity duration-500",
                        style: {
                            left: `${glowPos.x}%`,
                            opacity: glowPos.active ? 0.8 : 0
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10 flex w-full items-baseline justify-center px-3 sm:px-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative inline-flex items-baseline font-display font-black tracking-[-0.045em] text-white select-none leading-[0.74] translate-y-[10%]",
                            style: {
                                fontSize: 'clamp(3.6rem, 20.5vw, 22rem)'
                            },
                            "aria-label": "Eluntra",
                            children: [
                                WORDMARK_LETTERS.map((letter, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform",
                                        style: {
                                            opacity: revealed ? 1 : 0,
                                            transform: revealed ? 'translateY(0%)' : 'translateY(88%)',
                                            transitionDelay: `${idx * 55}ms`
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block cursor-default transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-3 hover:text-cyan-200",
                                            children: letter
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/Footer.tsx",
                                            lineNumber: 199,
                                            columnNumber: 17
                                        }, this)
                                    }, `${letter}-${idx}`, false, {
                                        fileName: "[project]/src/components/landing/Footer.tsx",
                                        lineNumber: 190,
                                        columnNumber: 15
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ml-1 self-start font-normal text-white/90 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-cyan-300",
                                    style: {
                                        fontSize: 'clamp(1.25rem, 3.6vw, 3.5rem)',
                                        lineHeight: 1,
                                        marginTop: '0.06em',
                                        opacity: revealed ? 1 : 0,
                                        transform: revealed ? 'scale(1)' : 'scale(0.65)',
                                        transitionDelay: '420ms'
                                    },
                                    children: "®"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/Footer.tsx",
                                    lineNumber: 205,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/Footer.tsx",
                            lineNumber: 184,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 183,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing/Footer.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center justify-between gap-3 bg-[#02050A] px-4 py-6 text-center font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase sm:px-6 sm:text-[11px] sm:tracking-[0.18em] md:flex-row md:px-10 md:text-left",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "© ELUNTRA | ",
                            new Date().getFullYear()
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 224,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-center gap-x-5 gap-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "PDF · IMAGE · VIDEO · PRESENTATIONS"
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Footer.tsx",
                                lineNumber: 226,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#top",
                                className: "inline-flex items-center gap-1.5 text-cyan-300/90 transition-colors hover:text-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Top"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Footer.tsx",
                                        lineNumber: 231,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                        className: "h-3.5 w-3.5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Footer.tsx",
                                        lineNumber: 232,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/Footer.tsx",
                                lineNumber: 227,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/Footer.tsx",
                        lineNumber: 225,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing/Footer.tsx",
                lineNumber: 223,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landing/Footer.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/HeroSection.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HeroSection",
    ()=>HeroSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js [app-ssr] (ecmascript) <export default as FileSpreadsheet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/eluntraData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/seoTools.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/eluntraLogic.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$ChromaticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/reactdrops/ChromaticButton.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/ScrollReveal.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
const AI_EXAMPLE_PROMPTS = [
    'Convert Q4_Board_Report.docx into 12 executive slides',
    'Compress Annual_Compliance_Pack.pdf below 2 MB',
    'Reduce product demo video size for email'
];
function HeroSection({ onOpenWorkspace, onLaunchTool }) {
    const [previewMode, setPreviewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('present');
    const [activeSlideIdx, setActiveSlideIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [pdfPreset, setPdfPreset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('compact');
    const [selectedPromptIdx, setSelectedPromptIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const sampleDeck = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_PRESENTATIONS"][0];
    const currentSlide = sampleDeck.slides[activeSlideIdx] ?? sampleDeck.slides[0];
    const pdfEstimate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["estimatePdfCompression"])(18_400_000, pdfPreset);
    const activePrompt = AI_EXAMPLE_PROMPTS[selectedPromptIdx];
    const aiRoute = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["classifyEluntraCommand"])(activePrompt);
    const quickTools = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOLS"].filter((t)=>t.popular).slice(0, 4);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "top",
        className: "relative overflow-hidden bg-white pt-6 pb-16 transition-colors dark:bg-[#050C16] lg:pt-10 lg:pb-20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-[1200px] px-4 sm:px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "eluntra-dot-grid relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-[#EFF8FA] via-[#F7FBFD] to-white px-4 pt-10 pb-6 shadow-[0_20px_70px_-30px_rgba(10,34,57,0.14)] dark:border-white/10 dark:from-[#0A1D33] dark:via-[#081526] dark:to-[#06101D] dark:shadow-[0_24px_80px_-28px_rgba(0,0,0,0.75)] sm:px-10 sm:pt-12 sm:pb-8 lg:pt-16 lg:pb-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-hidden": "true",
                            className: "animate-orb-float pointer-events-none absolute -top-24 left-1/2 h-80 w-[620px] rounded-full bg-gradient-to-r from-cyan-300/35 via-[#0EA5B7]/25 to-sky-300/30 blur-3xl dark:from-cyan-500/20 dark:via-[#088395]/20 dark:to-indigo-500/15"
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-hidden": "true",
                            className: "animate-orb-drift pointer-events-none absolute -right-24 bottom-12 h-64 w-64 rounded-full bg-teal-300/20 blur-3xl dark:bg-cyan-400/10"
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                            lineNumber: 51,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-10 mx-auto max-w-3xl text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "animate-hero-rise text-xs font-semibold tracking-wide text-[#088395] dark:text-cyan-300",
                                    style: {
                                        animationDelay: '40ms'
                                    },
                                    children: "All-in-one workspace · PDF · Image · Video · PowerPoint"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 58,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "animate-hero-rise mt-4 font-display font-bold tracking-tight text-[#0A2239] leading-[1.08] dark:text-white",
                                    style: {
                                        fontSize: 'clamp(1.85rem, 4.6vw, 3.95rem)',
                                        textWrap: 'balance',
                                        animationDelay: '110ms'
                                    },
                                    children: [
                                        "Convert, compress, and design all your files in",
                                        ' ',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block rounded-xl bg-[#CCF2F4] px-2.5 py-0.5 text-[#0A2239] dark:bg-cyan-400/20 dark:text-cyan-200 sm:px-3",
                                            children: "seconds."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 74,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "animate-hero-rise mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg",
                                    style: {
                                        animationDelay: '190ms'
                                    },
                                    children: "Convert images to PDF, merge or shrink PDFs, reduce video size, and turn Word reports into branded PowerPoint decks—all inside one fast glass-clean workspace."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "animate-hero-rise mt-8 flex flex-wrap items-center justify-center gap-3.5",
                                    style: {
                                        animationDelay: '260ms'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$ChromaticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChromaticButton"], {
                                            type: "button",
                                            onClick: ()=>onOpenWorkspace('overview'),
                                            className: "group rounded-xl px-6 py-3",
                                            children: [
                                                "Open Workspace Free",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 98,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "#tools",
                                            className: "inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/75 px-5 py-3 text-sm font-semibold text-[#0A2239] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#088395] hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50 dark:hover:bg-white/10 whitespace-nowrap shrink-0",
                                            children: "Browse All 16 Tools"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 103,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 88,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "animate-hero-rise mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400",
                                    style: {
                                        animationDelay: '320ms'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Popular:"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 116,
                                            columnNumber: 15
                                        }, this),
                                        quickTools.map((tool, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>onLaunchTool(tool),
                                                        className: "font-semibold text-[#0A2239] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#088395] hover:decoration-[#088395] dark:text-slate-200 dark:decoration-white/20 dark:hover:text-cyan-300 dark:hover:decoration-cyan-300 cursor-pointer",
                                                        children: tool.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                        lineNumber: 119,
                                                        columnNumber: 19
                                                    }, this),
                                                    index < quickTools.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-slate-300 dark:text-slate-600",
                                                        "aria-hidden": "true",
                                                        children: "·"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                        lineNumber: 127,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, tool.id, true, {
                                                fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                lineNumber: 118,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "animate-hero-rise relative z-10 mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-slate-900/15 bg-[#091524]/95 text-white shadow-[0_24px_60px_-15px_rgba(6,21,36,0.45)] backdrop-blur-xl transition-transform duration-500 hover:shadow-[0_32px_72px_-16px_rgba(8,131,149,0.32)] dark:border-white/15 dark:bg-[#07111F]/95",
                            style: {
                                animationDelay: '390ms'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3 sm:px-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "hidden items-center gap-1.5 sm:flex",
                                                    "aria-hidden": "true",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "h-2.5 w-2.5 rounded-full bg-white/20"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 145,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "h-2.5 w-2.5 rounded-full bg-white/20"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 146,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "h-2.5 w-2.5 rounded-full bg-white/20"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 147,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 144,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    role: "tablist",
                                                    "aria-label": "Interactive product preview modes",
                                                    className: "inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-white/[0.07] p-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            role: "tab",
                                                            "aria-selected": previewMode === 'present',
                                                            onClick: ()=>setPreviewMode('present'),
                                                            className: `inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${previewMode === 'present' ? 'bg-white text-[#0A2239] shadow-xs' : 'text-slate-300 hover:text-white'}`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__["FileSpreadsheet"], {
                                                                    className: "h-3.5 w-3.5",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 165,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Present"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 166,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 154,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            role: "tab",
                                                            "aria-selected": previewMode === 'pdf',
                                                            onClick: ()=>setPreviewMode('pdf'),
                                                            className: `inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${previewMode === 'pdf' ? 'bg-white text-[#0A2239] shadow-xs' : 'text-slate-300 hover:text-white'}`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                    className: "h-3.5 w-3.5",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 179,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "PDF"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 180,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 168,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            role: "tab",
                                                            "aria-selected": previewMode === 'ai',
                                                            onClick: ()=>setPreviewMode('ai'),
                                                            className: `inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${previewMode === 'ai' ? 'bg-white text-[#0A2239] shadow-xs' : 'text-slate-300 hover:text-white'}`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                                    className: "h-3.5 w-3.5",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 193,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "AI Assistant"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 194,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 182,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 149,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 143,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "truncate font-mono text-xs text-slate-400",
                                            children: [
                                                "eluntra.app /",
                                                ' ',
                                                previewMode === 'present' ? 'word-to-pptx' : previewMode === 'pdf' ? 'compress-pdf' : 'assistant'
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 199,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 142,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4 sm:p-6",
                                    children: [
                                        previewMode === 'present' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: `relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-6 transition-colors sm:p-7 ${activeSlideIdx === 0 ? 'bg-gradient-to-br from-[#0D2B47] to-[#081A2E] text-white' : 'bg-white text-slate-900'}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-start justify-between gap-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: `text-xs font-medium ${activeSlideIdx === 0 ? 'text-cyan-300' : 'text-[#088395]'}`,
                                                                            children: currentSlide.kicker
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 222,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                                            className: `mt-1.5 font-display text-xl font-bold leading-snug sm:text-2xl ${activeSlideIdx === 0 ? 'text-white' : 'text-[#0A2239]'}`,
                                                                            children: currentSlide.title
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 229,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 221,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white p-1.5",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                        src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ELUNTRA_LOGO_MARK"],
                                                                        alt: "Corporate template mark",
                                                                        referrerPolicy: "no-referrer",
                                                                        className: "h-full w-full object-contain"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                        lineNumber: 238,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 237,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 220,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "my-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "sm:col-span-8",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: `text-sm leading-relaxed ${activeSlideIdx === 0 ? 'text-slate-200' : 'text-slate-600'}`,
                                                                            children: currentSlide.keyMessage
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 249,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: `mt-3 space-y-1.5 text-xs ${activeSlideIdx === 0 ? 'text-slate-300' : 'text-slate-700'}`,
                                                                            children: currentSlide.bullets.slice(0, 2).map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                    className: "flex items-start gap-2",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: `mt-1.5 h-1 w-1 shrink-0 rounded-full ${activeSlideIdx === 0 ? 'bg-cyan-300' : 'bg-[#088395]'}`
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                                            lineNumber: 263,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            children: b
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                                            lineNumber: 268,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    ]
                                                                                }, b, true, {
                                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                                    lineNumber: 262,
                                                                                    columnNumber: 29
                                                                                }, this))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 256,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 248,
                                                                    columnNumber: 23
                                                                }, this),
                                                                currentSlide.metricValue && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: `rounded-lg p-3.5 sm:col-span-4 ${activeSlideIdx === 0 ? 'border border-white/10 bg-white/10 text-white backdrop-blur-md' : 'bg-[#0A2239] text-white'}`,
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "font-mono text-2xl font-semibold tabular-nums",
                                                                            children: currentSlide.metricValue
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 282,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-0.5 text-[11px] text-slate-300",
                                                                            children: currentSlide.metricLabel
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 285,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 275,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 247,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `flex items-center justify-between border-t pt-3 text-[11px] ${activeSlideIdx === 0 ? 'border-white/15 text-slate-300' : 'border-slate-200 text-slate-500'}`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Company Template Applied · Editable PPTX"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 299,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-mono tabular-nums",
                                                                    children: [
                                                                        "Slide ",
                                                                        activeSlideIdx + 1,
                                                                        " / ",
                                                                        sampleDeck.slides.length
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 300,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 292,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 213,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center justify-between gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2",
                                                            children: sampleDeck.slides.map((s, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>setActiveSlideIdx(idx),
                                                                    className: `rounded-md border px-2.5 py-1 text-xs font-mono tabular-nums transition-colors cursor-pointer ${activeSlideIdx === idx ? 'border-cyan-400 bg-cyan-400/20 text-cyan-200' : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'}`,
                                                                    children: [
                                                                        "0",
                                                                        idx + 1
                                                                    ]
                                                                }, s.id, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 309,
                                                                    columnNumber: 25
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 307,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>onOpenWorkspace('present'),
                                                            className: "inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white whitespace-nowrap cursor-pointer",
                                                            children: [
                                                                "Try Word to PowerPoint",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                    className: "h-3.5 w-3.5",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 329,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 323,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 306,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 212,
                                            columnNumber: 17
                                        }, this),
                                        previewMode === 'pdf' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-xl border border-white/10 bg-white/[0.04] p-5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-wrap items-center justify-between gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm font-semibold text-white",
                                                                            children: "Annual_Report_2026.pdf"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 341,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-0.5 text-xs text-slate-400",
                                                                            children: [
                                                                                "48 pages · Crisp readable text · ",
                                                                                pdfEstimate.qualityLabel
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 342,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 340,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-mono text-xs font-medium text-cyan-300",
                                                                    children: "Free Tool"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 346,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 339,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-5 flex flex-wrap items-center gap-2",
                                                            children: [
                                                                'compact',
                                                                'balanced',
                                                                'archive'
                                                            ].map((preset)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>setPdfPreset(preset),
                                                                    className: `rounded-md border px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer ${pdfPreset === preset ? 'border-cyan-400 bg-cyan-400/20 text-cyan-200' : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'}`,
                                                                    children: preset
                                                                }, preset, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 351,
                                                                    columnNumber: 25
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 349,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5 sm:gap-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-[11px] text-slate-400 sm:text-xs",
                                                                            children: "Original Size"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 368,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-1 font-mono text-sm font-semibold text-white tabular-nums sm:text-lg",
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatFileSize"])(pdfEstimate.originalBytes)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 369,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 367,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-[11px] text-slate-400 sm:text-xs",
                                                                            children: "New Size"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 374,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-1 font-mono text-sm font-semibold text-cyan-300 tabular-nums sm:text-lg",
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatFileSize"])(pdfEstimate.processedBytes)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 375,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 373,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-[11px] text-slate-400 sm:text-xs",
                                                                            children: "Saved"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 380,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-1 font-mono text-sm font-semibold text-emerald-400 tabular-nums sm:text-lg",
                                                                            children: [
                                                                                "-",
                                                                                pdfEstimate.reductionPercent,
                                                                                "%"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 381,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 379,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 366,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "h-2 w-full overflow-hidden rounded-full bg-white/10",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "h-full rounded-full bg-cyan-400 transition-transform duration-200 origin-left",
                                                                        style: {
                                                                            transform: `scaleX(${Math.max(0.06, 1 - pdfEstimate.reductionPercent / 100)})`
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                        lineNumber: 389,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 388,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "mt-2 text-xs text-slate-400 tabular-nums",
                                                                    children: [
                                                                        "Saved ",
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatFileSize"])(pdfEstimate.savedBytes),
                                                                        " — ready to send via email"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 396,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 387,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 338,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center justify-between gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-slate-400",
                                                            children: "Compress PDF · Merge PDF · Image to PDF · Split PDF"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 403,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>onOpenWorkspace('pdf'),
                                                            className: "inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white whitespace-nowrap cursor-pointer",
                                                            children: [
                                                                "Open PDF Tools",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                    className: "h-3.5 w-3.5",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 412,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 406,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 402,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 337,
                                            columnNumber: 17
                                        }, this),
                                        previewMode === 'ai' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 gap-2 sm:grid-cols-3",
                                                    children: AI_EXAMPLE_PROMPTS.map((promptText, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>setSelectedPromptIdx(idx),
                                                            className: `rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${selectedPromptIdx === idx ? 'border-cyan-400 bg-cyan-400/15 text-white' : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25'}`,
                                                            children: [
                                                                "“",
                                                                promptText,
                                                                "”"
                                                            ]
                                                        }, promptText, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 423,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 421,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-xl border border-white/10 bg-white/[0.04] p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm font-semibold text-white",
                                                                            children: aiRoute.operationName
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 441,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-0.5 text-xs text-slate-400",
                                                                            children: [
                                                                                "Opens directly in Eluntra",
                                                                                ' ',
                                                                                aiRoute.targetModule.charAt(0).toUpperCase() + aiRoute.targetModule.slice(1)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 442,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 440,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-mono text-xs font-medium text-cyan-300 tabular-nums",
                                                                    children: aiRoute.requiresAi ? `AI Assisted · ${aiRoute.estimatedCredits} credits` : 'Instant Tool · Free'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 448,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 439,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "mt-3 space-y-1.5",
                                                            children: aiRoute.steps.slice(0, 3).map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    className: "flex items-start gap-2 text-xs text-slate-300",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                            className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400",
                                                                            "aria-hidden": "true"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 458,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: step
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                            lineNumber: 462,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, step, true, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 457,
                                                                    columnNumber: 25
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 455,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 438,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center justify-between gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-slate-400",
                                                            children: "Just type what you need—Eluntra opens the right tool"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 469,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>onOpenWorkspace('ai', activePrompt),
                                                            className: "inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white whitespace-nowrap cursor-pointer",
                                                            children: [
                                                                "Ask Eluntra AI",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                    className: "h-3.5 w-3.5",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                                    lineNumber: 478,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                            lineNumber: 472,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                                    lineNumber: 468,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                                            lineNumber: 420,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 209,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-14 grid grid-cols-1 gap-8 border-y border-slate-200 py-10 dark:border-white/10 md:grid-cols-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                            delay: 0,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white",
                                    children: "In seconds"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 490,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100",
                                    children: "Instant PDF, image & video tools"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 493,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400",
                                    children: "Convert images to PDF, merge documents, or shrink files with exact before-and-after size metrics."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 496,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                            lineNumber: 489,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                            delay: 90,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white",
                                    children: "All 16+ tools"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 502,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100",
                                    children: "Documents, media & slides together"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 505,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400",
                                    children: "Replace five disconnected sites with one cohesive workspace covering PDF, JPG, PNG, WebP, MP4, GIF, and editable PPTX."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 508,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                            lineNumber: 501,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                            delay: 180,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white",
                                    children: "Always private"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 514,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100",
                                    children: "Zero watermarks, full control"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 517,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400",
                                    children: "Your documents stay encrypted and private, and everyday file utilities never consume AI credits."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                                    lineNumber: 520,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/HeroSection.tsx",
                            lineNumber: 513,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/HeroSection.tsx",
                    lineNumber: 488,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/landing/HeroSection.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/landing/HeroSection.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/LandingPage.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LandingPage",
    ()=>LandingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useTheme.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$CapabilityMarquee$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/CapabilityMarquee.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$FlagshipWorkflow$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/FlagshipWorkflow.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$Footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/Footer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$HeroSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/HeroSection.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ModulesBento$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/ModulesBento.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$Navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/Navbar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$PricingAndContact$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/PricingAndContact.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ToolsDirectory$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/ToolsDirectory.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
function mapModuleToInterest(module) {
    switch(module){
        case 'present':
            return 'Eluntra Present';
        case 'pdf':
            return 'Eluntra PDF';
        case 'design':
            return 'Eluntra Design';
        case 'image':
        case 'video':
            return 'Eluntra Image & Video';
        default:
            return 'Full Platform';
    }
}
function LandingPage() {
    const { theme, toggleTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const [selectedInterest, setSelectedInterest] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('Eluntra Present');
    const [selectedContextNote, setSelectedContextNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    function scrollToOnboarding(interest, contextNote) {
        setSelectedInterest(interest);
        setSelectedContextNote(contextNote);
        const target = document.getElementById('contact');
        target?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    function handleOpenWorkspace(module = 'overview', initialPrompt) {
        const interest = mapModuleToInterest(module);
        const note = initialPrompt ? `Selected prompt: “${initialPrompt}”` : module === 'overview' ? 'Requesting access to the full Eluntra Workspace' : `Selected studio: ${interest}`;
        scrollToOnboarding(interest, note);
    }
    function handleLaunchTool(tool) {
        const interest = mapModuleToInterest(tool.targetModule);
        scrollToOnboarding(interest, `Selected tool: ${tool.label}`);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-[#050C16] dark:text-slate-100",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$Navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Navbar"], {
                theme: theme,
                onToggleTheme: toggleTheme,
                onOpenWorkspace: (m)=>handleOpenWorkspace(m),
                onLaunchTool: handleLaunchTool
            }, void 0, false, {
                fileName: "[project]/src/components/landing/LandingPage.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$HeroSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HeroSection"], {
                        onOpenWorkspace: handleOpenWorkspace,
                        onLaunchTool: handleLaunchTool
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/LandingPage.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$CapabilityMarquee$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CapabilityMarquee"], {}, void 0, false, {
                        fileName: "[project]/src/components/landing/LandingPage.tsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ToolsDirectory$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ToolsDirectory"], {
                        onLaunchTool: handleLaunchTool
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/LandingPage.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ModulesBento$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ModulesBento"], {
                        onOpenWorkspace: handleOpenWorkspace
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/LandingPage.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$FlagshipWorkflow$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FlagshipWorkflow"], {
                        onOpenWorkspace: (m)=>handleOpenWorkspace(m)
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/LandingPage.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$PricingAndContact$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PricingAndContact"], {
                        onOpenWorkspace: (m)=>handleOpenWorkspace(m),
                        selectedModuleInterest: selectedInterest,
                        selectedContextNote: selectedContextNote,
                        onClearContextNote: ()=>setSelectedContextNote(null)
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/LandingPage.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing/LandingPage.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$Footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Footer"], {
                onOpenWorkspace: (m)=>handleOpenWorkspace(m),
                onLaunchTool: handleLaunchTool
            }, void 0, false, {
                fileName: "[project]/src/components/landing/LandingPage.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landing/LandingPage.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/ModulesBento.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ModulesBento",
    ()=>ModulesBento
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/eluntraData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/eluntraLogic.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$ChromaticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/reactdrops/ChromaticButton.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$DepthFieldCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/reactdrops/DepthFieldCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$LiquidGlassOrb$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/reactdrops/LiquidGlassOrb.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/ScrollReveal.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
const ROUTER_COMMANDS = [
    'Convert this Word report into 15 slides using our company template',
    'Merge 3 PDFs and compress the final file below 2 MB',
    'Create a branded presentation cover in navy and ocean teal',
    'Reduce this product video size and turn a clip into a GIF'
];
function ModulesBento({ onOpenWorkspace }) {
    const [selectedCmd, setSelectedCmd] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(ROUTER_COMMANDS[0]);
    const plan = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["classifyEluntraCommand"])(selectedCmd);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "modules",
        className: "relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-white/10 dark:bg-[#050C16] lg:py-24",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "animate-orb-drift pointer-events-none absolute top-1/3 left-1/4 h-96 w-96 rounded-full bg-cyan-200/25 blur-3xl dark:bg-cyan-500/10"
            }, void 0, false, {
                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 mx-auto max-w-[1200px] px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                        className: "max-w-2xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-medium text-[#088395] dark:text-cyan-400",
                                children: "02. Creative & File Studios"
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-4xl",
                                style: {
                                    textWrap: 'balance'
                                },
                                children: [
                                    "Six focused tools that work together,",
                                    ' ',
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-slate-400 dark:text-slate-500",
                                        children: "without switching five tabs."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                        lineNumber: 50,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300",
                                children: "Stop juggling separate websites to convert an image to PDF, shrink a video, and prepare a client slide deck. Everything lives in one fast workspace."
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                lineNumber: 54,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                                className: "lg:col-span-7",
                                delay: 40,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$DepthFieldCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DepthFieldCard"], {
                                    className: "h-full",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "flex h-full flex-col justify-between p-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center justify-between gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs font-medium text-slate-500 dark:text-slate-400",
                                                                children: [
                                                                    "Presentations ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        "aria-hidden": "true",
                                                                        children: "·"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 69,
                                                                        columnNumber: 35
                                                                    }, this),
                                                                    " Word to PowerPoint"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 68,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono text-xs text-[#088395] dark:text-cyan-400",
                                                                children: "DOCX → PPTX"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 71,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 67,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white",
                                                        children: "Eluntra Present"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 76,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 max-w-[54ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300",
                                                        children: "Upload your company PowerPoint template once. Turn Word documents or written notes into clean, editable presentations complete with your brand colours, fonts, and speaker notes."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 79,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-6 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-5 dark:border-white/10 sm:grid-cols-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs font-semibold text-[#0A2239] dark:text-white",
                                                                        children: "Reusable Brand Style"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 87,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400",
                                                                        children: "Keeps your logo, fonts, and slide layouts consistent on every deck"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 90,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 86,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs font-semibold text-[#0A2239] dark:text-white",
                                                                        children: "Easy Slide Edits"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 95,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400",
                                                                        children: "Reorder, duplicate, rewrite single slides, and edit speaker notes"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 98,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 94,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs font-semibold text-[#0A2239] dark:text-white",
                                                                        children: "Editable Export"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 103,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400",
                                                                        children: "Download a real PowerPoint (.pptx) file ready for your meeting"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 106,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 102,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 85,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                lineNumber: 66,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-7 flex items-center justify-between border-t border-slate-200/60 pt-5 dark:border-white/10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-slate-500 dark:text-slate-400",
                                                        children: "Editable .pptx · Speaker notes included"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 114,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>onOpenWorkspace('present'),
                                                        className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2239] hover:text-[#088395] dark:text-cyan-300 dark:hover:text-white whitespace-nowrap cursor-pointer",
                                                        children: [
                                                            "Open Present Studio",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                className: "h-4 w-4",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 123,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 117,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                lineNumber: 113,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                        lineNumber: 65,
                                        columnNumber: 13
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                                className: "lg:col-span-5",
                                delay: 110,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$DepthFieldCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DepthFieldCard"], {
                                    className: "h-full",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "flex h-full flex-col justify-between p-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-medium text-slate-500 dark:text-slate-400",
                                                        children: [
                                                            "Everyday PDF Tools ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "aria-hidden": "true",
                                                                children: "·"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 136,
                                                                columnNumber: 38
                                                            }, this),
                                                            " Instant Results"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 135,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white",
                                                        children: "Eluntra PDF"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 138,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
                                                        children: "Convert images to PDF, merge multiple PDFs, compress large reports under email size limits, split pages, or rotate crooked scans in seconds."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-6 border-t border-slate-200/80 pt-4 dark:border-white/10",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between py-1.5 text-xs",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-slate-500 dark:text-slate-400",
                                                                        children: "Original PDF"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 148,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-mono font-medium text-slate-800 tabular-nums dark:text-slate-200",
                                                                        children: "18.40 MB"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 149,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 147,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between border-t border-slate-200/60 py-1.5 text-xs dark:border-white/10",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-slate-500 dark:text-slate-400",
                                                                        children: "After Compression"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 154,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-mono font-semibold text-[#088395] tabular-nums dark:text-cyan-400",
                                                                        children: "1.72 MB"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 155,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 153,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between border-t border-slate-200/60 py-1.5 text-xs dark:border-white/10",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-slate-500 dark:text-slate-400",
                                                                        children: "AI Credit Cost"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 160,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-mono font-medium text-emerald-700 tabular-nums dark:text-emerald-400",
                                                                        children: "0 credits"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 161,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 159,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 146,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                lineNumber: 134,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-7 flex items-center justify-between border-t border-slate-200/60 pt-5 dark:border-white/10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-slate-500 dark:text-slate-400",
                                                        children: "Image to PDF · Merge · Compress"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 169,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>onOpenWorkspace('pdf'),
                                                        className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2239] hover:text-[#088395] dark:text-cyan-300 dark:hover:text-white whitespace-nowrap cursor-pointer",
                                                        children: [
                                                            "Open PDF Tools",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                className: "h-4 w-4",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 178,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 172,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                lineNumber: 168,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                        lineNumber: 133,
                                        columnNumber: 13
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                    lineNumber: 132,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                lineNumber: 131,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                                className: "lg:col-span-5",
                                delay: 60,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$DepthFieldCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DepthFieldCard"], {
                                    className: "h-full",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "flex h-full flex-col justify-between p-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-medium text-slate-500 dark:text-slate-400",
                                                        children: [
                                                            "Brand & Graphics ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "aria-hidden": "true",
                                                                children: "·"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 191,
                                                                columnNumber: 40
                                                            }, this),
                                                            " Always On-Brand"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 190,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white",
                                                        children: "Eluntra Design"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 193,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
                                                        children: "Save your logo, brand colours, and font choices once. Generate presentation covers, event flyers, and social posts that match your identity automatically."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 196,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-6 flex items-center justify-between border-t border-slate-200/80 pt-5 dark:border-white/10",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                            src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ELUNTRA_LOGO_MARK"],
                                                                            alt: "Saved brand profile logo",
                                                                            referrerPolicy: "no-referrer",
                                                                            className: "h-9 w-9 scale-125 object-contain mix-blend-multiply"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                            lineNumber: 204,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 203,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs font-semibold text-[#0A2239] dark:text-white",
                                                                                children: "Saved Brand Kit"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                                lineNumber: 212,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "font-mono text-[11px] text-slate-500 dark:text-slate-400",
                                                                                children: "#0A2239 · #088395 · Plus Jakarta Sans"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                                lineNumber: 215,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 211,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 202,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-1.5",
                                                                "aria-label": "Brand color palette swatches",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "h-5 w-5 rounded border border-slate-300 bg-[#0A2239] dark:border-white/20"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 221,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "h-5 w-5 rounded border border-slate-300 bg-[#088395] dark:border-white/20"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 222,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "h-5 w-5 rounded border border-slate-300 bg-[#0EA5B7] dark:border-white/20"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 223,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "h-5 w-5 rounded border border-slate-300 bg-[#F8FAFC] dark:border-white/20"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 224,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 220,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 201,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                lineNumber: 189,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-7 flex items-center justify-between border-t border-slate-200/60 pt-5 dark:border-white/10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-slate-500 dark:text-slate-400",
                                                        children: "Covers · Flyers · Social Graphics"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 230,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>onOpenWorkspace('design'),
                                                        className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2239] hover:text-[#088395] dark:text-cyan-300 dark:hover:text-white whitespace-nowrap cursor-pointer",
                                                        children: [
                                                            "Open Design Studio",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                className: "h-4 w-4",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 239,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 233,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                lineNumber: 229,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                        lineNumber: 188,
                                        columnNumber: 13
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                    lineNumber: 187,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                                className: "lg:col-span-7",
                                delay: 130,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$DepthFieldCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DepthFieldCard"], {
                                    className: "h-full",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "flex h-full flex-col justify-between p-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-1 gap-8 md:grid-cols-2 md:divide-x md:divide-slate-200/80 dark:md:divide-white/10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs font-medium text-slate-500 dark:text-slate-400",
                                                                children: [
                                                                    "Fast Image Tools ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        "aria-hidden": "true",
                                                                        children: "·"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 253,
                                                                        columnNumber: 38
                                                                    }, this),
                                                                    " JPG · PNG · WebP"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 252,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white",
                                                                children: "Eluntra Image"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 255,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
                                                                children: "Compress heavy photos, convert between JPG, PNG, and WebP, resize images to exact dimensions, or rotate pictures in one click."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 258,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>onOpenWorkspace('image'),
                                                                className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#088395] hover:text-[#0A2239] dark:text-cyan-400 dark:hover:text-white cursor-pointer",
                                                                children: [
                                                                    "Open Image Tools",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                        className: "h-4 w-4",
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 268,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 262,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 251,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "md:pl-8",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs font-medium text-slate-500 dark:text-slate-400",
                                                                children: [
                                                                    "Fast Video Tools ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        "aria-hidden": "true",
                                                                        children: "·"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 274,
                                                                        columnNumber: 38
                                                                    }, this),
                                                                    " MP4 · GIF · Audio"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 273,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white",
                                                                children: "Eluntra Video"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 276,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
                                                                children: "Reduce video file size for email and chat, trim clips to the right timestamps, extract clean audio tracks, or turn short demos into smooth GIFs."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 279,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>onOpenWorkspace('video'),
                                                                className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#088395] hover:text-[#0A2239] dark:text-cyan-400 dark:hover:text-white cursor-pointer",
                                                                children: [
                                                                    "Open Video Tools",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                        className: "h-4 w-4",
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 289,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 283,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 272,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                lineNumber: 250,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 pt-5 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Supports JPG · PNG · WebP · MP4 · WebM · GIF · WAV"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 295,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "No watermarks on exports"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                        lineNumber: 296,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                lineNumber: 294,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                        lineNumber: 249,
                                        columnNumber: 13
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                    lineNumber: 248,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                                className: "lg:col-span-12",
                                delay: 80,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: "relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A2239] via-[#081A2E] to-[#05101E] p-7 text-white shadow-xl lg:p-9",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "aria-hidden": "true",
                                            className: "pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                            lineNumber: 305,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "lg:col-span-5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$LiquidGlassOrb$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LiquidGlassOrb"], {
                                                                    activeLabel: plan.targetModule.toUpperCase(),
                                                                    isAiMode: plan.requiresAi
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                    lineNumber: 312,
                                                                    columnNumber: 19
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-xs font-medium tracking-wide text-cyan-300",
                                                                            children: "Eluntra AI Assistant"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                            lineNumber: 317,
                                                                            columnNumber: 21
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                            className: "mt-1 font-display text-2xl font-bold tracking-wide text-white",
                                                                            children: "Just say what you want done."
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                            lineNumber: 320,
                                                                            columnNumber: 21
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                    lineNumber: 316,
                                                                    columnNumber: 19
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                            lineNumber: 311,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-4 text-sm leading-relaxed text-slate-300",
                                                            children: "Type a plain instruction—like merging PDFs, shrinking a video, or building a 12-slide presentation—and Eluntra opens the exact right tool automatically."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                            lineNumber: 325,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-6",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$ChromaticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChromaticButton"], {
                                                                type: "button",
                                                                variant: "teal",
                                                                onClick: ()=>onOpenWorkspace('ai', selectedCmd),
                                                                children: [
                                                                    "Try Eluntra AI",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                        className: "h-4 w-4",
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                        lineNumber: 336,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                lineNumber: 330,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                            lineNumber: 329,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                    lineNumber: 310,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "lg:col-span-7",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
                                                            children: ROUTER_COMMANDS.map((cmd)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>setSelectedCmd(cmd),
                                                                    className: `rounded-xl border px-3.5 py-2.5 text-left text-xs leading-snug backdrop-blur-md transition-colors cursor-pointer ${selectedCmd === cmd ? 'border-cyan-400 bg-white/12 text-white' : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'}`,
                                                                    children: [
                                                                        "“",
                                                                        cmd,
                                                                        "”"
                                                                    ]
                                                                }, cmd, true, {
                                                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                    lineNumber: 344,
                                                                    columnNumber: 21
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                            lineNumber: 342,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-4 rounded-xl border border-white/15 bg-[#050E1B]/80 p-5 backdrop-blur-md",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex flex-wrap items-center justify-between gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm font-semibold text-white",
                                                                            children: plan.operationName
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                            lineNumber: 361,
                                                                            columnNumber: 21
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-mono text-xs text-cyan-300 tabular-nums",
                                                                            children: plan.requiresAi ? `AI Assisted · ${plan.estimatedCredits} credits` : 'Instant File Tool · 0 AI credits'
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                            lineNumber: 362,
                                                                            columnNumber: 21
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                    lineNumber: 360,
                                                                    columnNumber: 19
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "mt-2.5 text-xs leading-relaxed text-slate-300",
                                                                    children: [
                                                                        plan.steps[0],
                                                                        ". ",
                                                                        plan.steps[plan.steps.length - 1],
                                                                        "."
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                                    lineNumber: 368,
                                                                    columnNumber: 19
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                            lineNumber: 359,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                                    lineNumber: 341,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                            lineNumber: 309,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                    lineNumber: 304,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                                lineNumber: 303,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/ModulesBento.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing/ModulesBento.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landing/ModulesBento.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/Navbar.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.js [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.js [app-ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/eluntraData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/seoTools.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$AliveEyes$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/AliveEyes.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const SECTION_LINKS = [
    {
        id: 'modules',
        href: '#modules',
        label: 'Studios'
    },
    {
        id: 'workflow',
        href: '#workflow',
        label: 'How It Works'
    },
    {
        id: 'pricing',
        href: '#pricing',
        label: 'Pricing'
    }
];
function Navbar({ theme, onToggleTheme, onOpenWorkspace, onLaunchTool }) {
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [toolsOpen, setToolsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileToolsExpanded, setMobileToolsExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrollProgress, setScrollProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [activeSection, setActiveSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [ctaHovered, setCtaHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [sheenX, setSheenX] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const capsuleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Close dropdown/drawer on outside click or Escape
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        function handleOutsideClick(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setToolsOpen(false);
            }
        }
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                setToolsOpen(false);
                setMobileMenuOpen(false);
            }
        }
        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleKeyDown);
        return ()=>{
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);
    // Scroll morphing & live scroll-progress hairline
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        function onScroll() {
            const y = window.scrollY;
            setScrolled(y > 24);
            const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
            setScrollProgress(Math.min(Math.max(y / maxScroll, 0), 1));
        }
        onScroll();
        window.addEventListener('scroll', onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener('scroll', onScroll);
    }, []);
    // Active section scroll-spy highlight
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const ids = [
            'tools',
            'modules',
            'workflow',
            'pricing'
        ];
        const elements = ids.map((id)=>document.getElementById(id)).filter((el)=>el !== null);
        if (elements.length === 0) return;
        const observer = new IntersectionObserver((entries)=>{
            const visible = entries.filter((e)=>e.isIntersecting).sort((a, b)=>b.intersectionRatio - a.intersectionRatio);
            if (visible[0]?.target.id) {
                setActiveSection(visible[0].target.id);
            }
        }, {
            rootMargin: '-25% 0px -55% 0px',
            threshold: [
                0.1,
                0.35
            ]
        });
        elements.forEach((el)=>observer.observe(el));
        return ()=>observer.disconnect();
    }, []);
    function handleCapsuleMove(e) {
        const rect = capsuleRef.current?.getBoundingClientRect();
        if (!rect) return;
        const pct = (e.clientX - rect.left) / rect.width * 100;
        setSheenX(Math.min(Math.max(pct, 0), 100));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-2.5 z-40 px-2 transition-all duration-300 sm:top-3 sm:px-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: capsuleRef,
                onMouseMove: handleCapsuleMove,
                onMouseLeave: ()=>setSheenX(null),
                className: `glass-nav-capsule relative mx-auto flex w-full max-w-[1200px] items-center justify-between gap-1 rounded-full border px-2 transition-all duration-300 ease-out sm:gap-3 sm:px-5 ${scrolled ? 'h-14 border-slate-300/80 dark:border-cyan-400/25' : 'h-15 border-slate-200/85 sm:h-16 dark:border-white/15'}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute inset-0 overflow-hidden rounded-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 transition-opacity duration-300",
                                style: {
                                    opacity: sheenX !== null ? 1 : 0,
                                    background: sheenX !== null ? `radial-gradient(240px circle at ${sheenX}% 50%, rgba(14, 165, 183, 0.16), transparent 72%)` : undefined
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-testid": "nav-scroll-progress",
                                "data-progress": Math.round(scrollProgress * 100),
                                className: "absolute right-6 bottom-0 left-6 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#088395] via-cyan-400 to-sky-400 transition-transform duration-150 ease-out",
                                style: {
                                    transform: `scaleX(${scrollProgress})`,
                                    opacity: scrollProgress > 0.01 ? 0.9 : 0
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/Navbar.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#top",
                        className: "group relative z-10 flex min-w-0 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full py-1 pr-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-2.5 sm:pr-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-xs ring-1 ring-slate-200/80 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105 dark:ring-white/20 sm:h-9 sm:w-9",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ELUNTRA_LOGO_MARK"],
                                    alt: "Eluntra logo mark",
                                    referrerPolicy: "no-referrer",
                                    className: "h-7 w-7 scale-135 object-contain mix-blend-multiply sm:h-9 sm:w-9"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                    lineNumber: 151,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-display text-[13px] font-bold tracking-[0.08em] text-[#0A2239] transition-colors group-hover:text-[#088395] dark:text-white dark:group-hover:text-cyan-300 sm:text-lg sm:tracking-[0.15em]",
                                children: "ELUNTRA"
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/Navbar.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Primary",
                        className: "relative z-10 hidden items-center gap-1.5 text-sm font-medium text-slate-600 lg:flex dark:text-slate-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: dropdownRef,
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-expanded": toolsOpen,
                                        "aria-haspopup": "true",
                                        onClick: ()=>setToolsOpen((prev)=>!prev),
                                        className: `kinetic-roll inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${toolsOpen || activeSection === 'tools' ? 'bg-[#0A2239]/8 text-[#0A2239] dark:bg-white/12 dark:text-white' : 'text-slate-600 hover:bg-slate-900/5 hover:text-[#0A2239] dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "relative inline-block h-[1.35em] overflow-hidden align-top",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "kinetic-roll-inner",
                                                        children: "Tools"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 181,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "aria-hidden": "true",
                                                        className: "kinetic-roll-inner text-[#088395] dark:text-cyan-300",
                                                        children: "Tools"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 182,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                lineNumber: 180,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                className: `h-3.5 w-3.5 transition-transform duration-200 ${toolsOpen ? 'rotate-180 text-[#088395] dark:text-cyan-400' : ''}`,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                lineNumber: 189,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 169,
                                        columnNumber: 13
                                    }, this),
                                    toolsOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        role: "region",
                                        "aria-label": "All file and media tools",
                                        className: "glass-prism animate-dropdown-in absolute top-full left-1/2 z-50 mt-4 w-[740px] max-w-[92vw] -translate-x-1/2 rounded-3xl border border-slate-200/90 p-6 shadow-2xl dark:border-white/15",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-6 lg:grid-cols-4",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOL_CATEGORIES"].map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs font-semibold tracking-wide text-[#088395] dark:text-cyan-400",
                                                                children: category
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                                lineNumber: 206,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                className: "mt-3 space-y-2",
                                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOLS"].filter((t)=>t.category === category).map((tool)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: ()=>{
                                                                                setToolsOpen(false);
                                                                                onLaunchTool(tool);
                                                                            },
                                                                            className: "group/tool flex w-full items-center justify-between gap-1 text-left text-xs font-medium text-slate-700 transition-colors hover:text-[#088395] dark:text-slate-200 dark:hover:text-cyan-300 cursor-pointer",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    children: tool.label
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                                                                    lineNumber: 220,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                                    className: "h-3 w-3 shrink-0 -translate-x-1 opacity-0 transition-all duration-150 group-hover/tool:translate-x-0 group-hover/tool:opacity-100",
                                                                                    "aria-hidden": "true"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                                                                    lineNumber: 221,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/landing/Navbar.tsx",
                                                                            lineNumber: 212,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, tool.id, false, {
                                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                                        lineNumber: 211,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                                lineNumber: 209,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, category, true, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 205,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                lineNumber: 203,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs dark:border-white/10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-slate-500 dark:text-slate-400",
                                                        children: "Fast browser & workspace tools — no account needed to try."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 233,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: "#tools",
                                                        onClick: ()=>setToolsOpen(false),
                                                        className: "font-semibold text-[#0A2239] hover:text-[#088395] dark:text-white dark:hover:text-cyan-300",
                                                        children: "Browse all 16 tools →"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 236,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                lineNumber: 232,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 198,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            SECTION_LINKS.map((item)=>{
                                const isActive = activeSection === item.id;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: item.href,
                                    className: `kinetic-roll rounded-full px-3.5 py-1.5 whitespace-nowrap shrink-0 transition-all duration-200 ${isActive ? 'bg-[#0A2239]/8 text-[#0A2239] dark:bg-white/12 dark:text-white' : 'text-slate-600 hover:bg-slate-900/5 hover:text-[#0A2239] dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'}`,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "relative inline-block h-[1.35em] overflow-hidden align-top",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "kinetic-roll-inner",
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                lineNumber: 261,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                className: "kinetic-roll-inner text-[#088395] dark:text-cyan-300",
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                lineNumber: 262,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 260,
                                        columnNumber: 17
                                    }, this)
                                }, item.id, false, {
                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                    lineNumber: 251,
                                    columnNumber: 15
                                }, this);
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onOpenWorkspace('overview'),
                                className: "kinetic-roll rounded-full px-3.5 py-1.5 whitespace-nowrap shrink-0 text-slate-600 transition-all duration-200 hover:bg-slate-900/5 hover:text-[#0A2239] dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white cursor-pointer",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "relative inline-block h-[1.35em] overflow-hidden align-top",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "kinetic-roll-inner",
                                            children: "Workspace"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/Navbar.tsx",
                                            lineNumber: 279,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "kinetic-roll-inner text-[#088395] dark:text-cyan-300",
                                            children: "Workspace"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/Navbar.tsx",
                                            lineNumber: 280,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                    lineNumber: 278,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 273,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/Navbar.tsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10 flex items-center gap-1 shrink-0 sm:gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onToggleTheme,
                                "aria-label": theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
                                title: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
                                className: "group inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-white/75 text-slate-700 backdrop-blur-md transition-all duration-300 hover:border-[#088395] hover:text-[#0A2239] active:scale-95 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-white cursor-pointer sm:h-10 sm:w-10",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45",
                                    children: theme === 'dark' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                        className: "h-3.5 w-3.5 text-amber-300 sm:h-4 sm:w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 301,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                        className: "h-3.5 w-3.5 sm:h-4 sm:w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 303,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                    lineNumber: 299,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 292,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onOpenWorkspace('overview'),
                                onMouseEnter: ()=>setCtaHovered(true),
                                onMouseLeave: ()=>setCtaHovered(false),
                                className: "kinetic-roll group/cta relative inline-flex items-center gap-1 overflow-hidden rounded-full border border-[#0A2239]/20 bg-[#0A2239] px-2 py-1.5 text-[11px] font-semibold text-white shadow-[0_8px_22px_-8px_rgba(10,34,57,0.5)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-[#0D2C49] hover:shadow-[0_12px_28px_-6px_rgba(8,131,149,0.45)] active:translate-y-0 dark:border-white/25 dark:bg-white/[0.08] dark:text-white dark:backdrop-blur-md dark:hover:border-cyan-300/65 dark:hover:bg-white/[0.14] whitespace-nowrap shrink-0 cursor-pointer sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        className: "animate-pill-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 317,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$AliveEyes$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AliveEyes"], {
                                        excited: ctaHovered
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 321,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "relative inline-block h-[1.35em] overflow-hidden align-top",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "kinetic-roll-inner",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sm:hidden",
                                                        children: "Start"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 324,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "hidden sm:inline",
                                                        children: "Launch Workspace"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 325,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                lineNumber: 323,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                className: "kinetic-roll-inner text-cyan-300",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sm:hidden",
                                                        children: "Start"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 331,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "hidden sm:inline",
                                                        children: "Launch Workspace"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                                        lineNumber: 332,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                                lineNumber: 327,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 322,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 309,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu',
                                "aria-expanded": mobileMenuOpen,
                                onClick: ()=>setMobileMenuOpen((prev)=>!prev),
                                className: "inline-flex h-8 w-8 flex-col items-center justify-center gap-[4px] rounded-full border border-slate-200/90 bg-white/75 text-[#0A2239] backdrop-blur-md transition-colors hover:border-[#088395] lg:hidden dark:border-white/15 dark:bg-white/[0.06] dark:text-white cursor-pointer sm:h-10 sm:w-10 sm:gap-[4.5px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `block h-[1.8px] w-3.5 rounded-full bg-current transition-all duration-300 ease-out sm:w-4 ${mobileMenuOpen ? 'translate-y-[5.8px] rotate-45 sm:translate-y-[6.3px]' : ''}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 345,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `block h-[1.8px] w-3.5 rounded-full bg-current transition-all duration-200 sm:w-4 ${mobileMenuOpen ? 'scale-x-0 opacity-0' : 'opacity-100'}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 350,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `block h-[1.8px] w-3.5 rounded-full bg-current transition-all duration-300 ease-out sm:w-4 ${mobileMenuOpen ? '-translate-y-[5.8px] -rotate-45 sm:-translate-y-[6.3px]' : ''}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/Navbar.tsx",
                                        lineNumber: 355,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 338,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/Navbar.tsx",
                        lineNumber: 291,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing/Navbar.tsx",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "glass-prism animate-dropdown-in mx-auto mt-2.5 max-h-[78vh] max-w-[1200px] overflow-y-auto rounded-3xl border border-slate-200/90 px-4 py-5 shadow-2xl lg:hidden sm:px-5 dark:border-white/15",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Mobile Navigation",
                    className: "flex flex-col gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-expanded": mobileToolsExpanded,
                                    onClick: ()=>setMobileToolsExpanded((prev)=>!prev),
                                    className: "flex w-full items-center justify-between py-2 text-base font-semibold text-[#0A2239] dark:text-white cursor-pointer",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Tools"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/Navbar.tsx",
                                            lineNumber: 375,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                            className: `h-4 w-4 transition-transform duration-200 ${mobileToolsExpanded ? 'rotate-180 text-[#088395] dark:text-cyan-400' : ''}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/Navbar.tsx",
                                            lineNumber: 376,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                    lineNumber: 369,
                                    columnNumber: 15
                                }, this),
                                mobileToolsExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-1 space-y-4 border-t border-slate-200/70 pt-3 pb-2 dark:border-white/10",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOL_CATEGORIES"].map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-semibold text-[#088395] dark:text-cyan-400",
                                                    children: category
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                                    lineNumber: 387,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-1.5 grid grid-cols-2 gap-x-3 gap-y-2",
                                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOLS"].filter((t)=>t.category === category).map((tool)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>{
                                                                setMobileMenuOpen(false);
                                                                onLaunchTool(tool);
                                                            },
                                                            className: "text-left text-xs font-medium text-slate-700 hover:text-[#088395] dark:text-slate-300 dark:hover:text-cyan-300 cursor-pointer",
                                                            children: tool.label
                                                        }, tool.id, false, {
                                                            fileName: "[project]/src/components/landing/Navbar.tsx",
                                                            lineNumber: 392,
                                                            columnNumber: 27
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                                    lineNumber: 390,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, category, true, {
                                            fileName: "[project]/src/components/landing/Navbar.tsx",
                                            lineNumber: 386,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                    lineNumber: 384,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/Navbar.tsx",
                            lineNumber: 368,
                            columnNumber: 13
                        }, this),
                        SECTION_LINKS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: item.href,
                                onClick: ()=>setMobileMenuOpen(false),
                                className: "py-2 text-base font-medium text-slate-700 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white",
                                children: item.label
                            }, item.id, false, {
                                fileName: "[project]/src/components/landing/Navbar.tsx",
                                lineNumber: 412,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                setMobileMenuOpen(false);
                                onOpenWorkspace('overview');
                            },
                            className: "mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0A2239] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#088395] dark:bg-cyan-400 dark:text-[#050C16] cursor-pointer",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$AliveEyes$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AliveEyes"], {}, void 0, false, {
                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                    lineNumber: 430,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Launch Workspace"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/Navbar.tsx",
                                    lineNumber: 431,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing/Navbar.tsx",
                            lineNumber: 422,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing/Navbar.tsx",
                    lineNumber: 367,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/landing/Navbar.tsx",
                lineNumber: 366,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landing/Navbar.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/PricingAndContact.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PricingAndContact",
    ()=>PricingAndContact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/eluntraData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/eluntraLogic.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$ChromaticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/reactdrops/ChromaticButton.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/ScrollReveal.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function PricingAndContact({ onOpenWorkspace, selectedModuleInterest, selectedContextNote, onClearContextNote }) {
    const [cadence, setCadence] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('annual');
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        fullName: '',
        email: '',
        organisation: '',
        moduleInterest: selectedModuleInterest || 'Eluntra Present',
        teamSize: '11-50'
    });
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [submitting, setSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [submitError, setSubmitError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [confirmation, setConfirmation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (selectedModuleInterest) {
            setForm((prev)=>({
                    ...prev,
                    moduleInterest: selectedModuleInterest
                }));
        }
    }, [
        selectedModuleInterest
    ]);
    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitError(null);
        const validation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateLeadForm"])(form);
        if (!validation.valid) {
            setErrors(validation.errors);
            return;
        }
        setErrors({});
        setSubmitting(true);
        try {
            const response = await fetch('/api/v1/leads', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(form)
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Could not submit request.');
            }
            setConfirmation({
                id: data.id,
                organisation: data.organisation
            });
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : 'Unable to send request right now.');
        } finally{
            setSubmitting(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "pricing",
        className: "relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-white/10 dark:bg-[#050C16] lg:py-24",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "animate-orb-drift pointer-events-none absolute top-24 left-1/3 h-80 w-96 rounded-full bg-cyan-200/20 blur-3xl dark:bg-cyan-500/10"
            }, void 0, false, {
                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                        className: "flex flex-col justify-between gap-6 lg:flex-row lg:items-end",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-w-2xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-medium text-[#088395] dark:text-cyan-400",
                                        children: "04. Plans & Pricing"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 87,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-4xl",
                                        style: {
                                            textWrap: 'balance'
                                        },
                                        children: [
                                            "Simple plans for individuals",
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-slate-400 dark:text-slate-500",
                                                children: "and growing teams."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                lineNumber: 95,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 90,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300",
                                        children: "Everyday file tools like Merge PDF, Image to PDF, and video compression never burn AI credits. Only pay for AI slide and design volume when you need more."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 97,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                lineNumber: 86,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "group",
                                "aria-label": "Billing cadence",
                                className: "inline-flex items-center gap-1 self-start rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/5 lg:self-auto",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setCadence('monthly'),
                                        "aria-pressed": cadence === 'monthly',
                                        className: `rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${cadence === 'monthly' ? 'bg-white text-[#0A2239] shadow-xs dark:bg-cyan-400 dark:text-[#050C16]' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`,
                                        children: "Monthly"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 108,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setCadence('annual'),
                                        "aria-pressed": cadence === 'annual',
                                        className: `rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${cadence === 'annual' ? 'bg-white text-[#0A2239] shadow-xs dark:bg-cyan-400 dark:text-[#050C16]' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`,
                                        children: "Annual (Save 20%)"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 120,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$eluntraData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PRICING_TIERS"].map((tier, idx)=>{
                            const pricing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$eluntraLogic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculatePlanPrice"])(tier.monthlyPrice, cadence);
                            const isEnterprise = tier.monthlyPrice === null;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                                delay: idx * 75,
                                className: "h-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `glass-prism flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${tier.featured ? 'border-[#088395] ring-1 ring-[#088395]/20 dark:border-cyan-400/70 dark:ring-cyan-400/20' : 'border-slate-200/80 dark:border-white/10'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-medium text-[#088395] dark:text-cyan-400",
                                                    children: tier.audience
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 150,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "mt-1.5 font-display text-2xl font-bold text-[#0A2239] dark:text-white",
                                                    children: tier.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-4 flex items-baseline gap-1.5",
                                                    children: pricing.displayMonthly === null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-display text-3xl font-bold text-[#0A2239] dark:text-white",
                                                        children: "Custom"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                        lineNumber: 159,
                                                        columnNumber: 23
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono text-3xl font-bold text-[#0A2239] tabular-nums dark:text-white",
                                                                children: [
                                                                    "$",
                                                                    pricing.displayMonthly
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                lineNumber: 164,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-xs text-slate-500 dark:text-slate-400",
                                                                children: "/ month"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                lineNumber: 167,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                        lineNumber: 163,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 157,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-1 min-h-4 text-xs text-slate-500 tabular-nums dark:text-slate-400",
                                                    children: cadence === 'annual' && pricing.yearlySavings > 0 ? `Billed $${pricing.annualTotal}/yr · Saves $${pricing.yearlySavings}/yr` : pricing.displayMonthly === 0 ? 'No credit card required' : isEnterprise ? 'Custom team agreement' : 'Billed monthly'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 171,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300",
                                                    children: tier.description
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                                    className: "mt-6 space-y-2.5 border-t border-slate-200/80 pt-5 text-xs dark:border-white/10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                    className: "whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400",
                                                                    children: "AI Credits"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 187,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                    className: "text-right font-medium text-[#0A2239] tabular-nums whitespace-nowrap dark:text-slate-100",
                                                                    children: tier.limits.aiCredits
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 190,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 186,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                    className: "whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400",
                                                                    children: "Storage"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 195,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                    className: "text-right font-medium text-[#0A2239] tabular-nums whitespace-nowrap dark:text-slate-100",
                                                                    children: tier.limits.storage
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 198,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 194,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                    className: "whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400",
                                                                    children: "Templates"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 203,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                    className: "text-right font-medium text-[#0A2239] whitespace-nowrap dark:text-slate-100",
                                                                    children: tier.limits.templates
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 206,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 202,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                    className: "whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400",
                                                                    children: "Seats"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 211,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                    className: "text-right font-medium text-[#0A2239] whitespace-nowrap dark:text-slate-100",
                                                                    children: tier.limits.seats
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 214,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 210,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                    className: "whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400",
                                                                    children: "Speed"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 219,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                    className: "text-right font-medium text-[#0A2239] whitespace-nowrap dark:text-slate-100",
                                                                    children: tier.limits.workers
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 222,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 218,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 149,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>{
                                                if (isEnterprise) {
                                                    document.getElementById('contact')?.scrollIntoView({
                                                        behavior: 'smooth'
                                                    });
                                                } else {
                                                    onOpenWorkspace('overview');
                                                }
                                            },
                                            className: `mt-7 w-full rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${tier.featured ? 'bg-[#0A2239] text-white hover:bg-[#088395] dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300' : 'border border-slate-300 bg-white/80 text-[#0A2239] hover:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/60'}`,
                                            children: isEnterprise ? 'Contact Sales' : tier.ctaLabel
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 229,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                    lineNumber: 142,
                                    columnNumber: 17
                                }, this)
                            }, tier.id, false, {
                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                lineNumber: 141,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                        delay: 60,
                        className: "mt-20 grid scroll-mt-20 grid-cols-1 gap-10 border-t border-slate-200/80 pt-16 dark:border-white/10 lg:grid-cols-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                id: "contact",
                                className: "scroll-mt-24 lg:col-span-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-medium text-[#088395] dark:text-cyan-400",
                                        children: "05. Team Onboarding"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 258,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white",
                                        style: {
                                            textWrap: 'balance'
                                        },
                                        children: "Bring your company PowerPoint templates and team into Eluntra."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 261,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
                                        children: "Request a guided demo to test your existing PowerPoint templates, shared brand kits, and high-volume PDF and video workflows with your team."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 267,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 space-y-2 border-t border-slate-200/80 pt-5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "h-4 w-4 text-[#088395] dark:text-cyan-400",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                        lineNumber: 273,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Live test with your company’s own PowerPoint template"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                lineNumber: 272,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "h-4 w-4 text-[#088395] dark:text-cyan-400",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                        lineNumber: 277,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Shared team folders, roles, and private file security"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                lineNumber: 276,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "h-4 w-4 text-[#088395] dark:text-cyan-400",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                        lineNumber: 281,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Personal response from our team within one business day"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                lineNumber: 280,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                        lineNumber: 271,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                lineNumber: 257,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass-prism rounded-2xl border border-slate-200/80 p-5 sm:p-7 dark:border-white/10 lg:col-span-7",
                                children: confirmation ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    role: "status",
                                    className: "py-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs font-semibold text-[#088395] dark:text-cyan-400",
                                            children: "Request Received"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 290,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white",
                                            children: [
                                                "Demo briefing scheduled for ",
                                                confirmation.organisation
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 293,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 text-sm text-slate-600 dark:text-slate-300",
                                            children: [
                                                "Reference ID",
                                                ' ',
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[#0A2239] dark:text-cyan-300",
                                                    children: confirmation.id
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 298,
                                                    columnNumber: 19
                                                }, this),
                                                ". Our team will follow up at",
                                                ' ',
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium text-slate-900 dark:text-white",
                                                    children: form.email
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 302,
                                                    columnNumber: 19
                                                }, this),
                                                ' ',
                                                "with onboarding details and template testing instructions."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 296,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-6 flex flex-wrap items-center gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$ChromaticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChromaticButton"], {
                                                    type: "button",
                                                    onClick: ()=>onOpenWorkspace('overview'),
                                                    children: [
                                                        "Explore Interactive Workspace",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            className: "h-4 w-4",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 308,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 306,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>{
                                                        setConfirmation(null);
                                                        setForm({
                                                            fullName: '',
                                                            email: '',
                                                            organisation: '',
                                                            moduleInterest: 'Eluntra Present',
                                                            teamSize: '11-50'
                                                        });
                                                    },
                                                    className: "text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white cursor-pointer",
                                                    children: "Submit another inquiry"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 310,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 305,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                    lineNumber: 289,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    onSubmit: handleSubmit,
                                    noValidate: true,
                                    className: "space-y-4",
                                    children: [
                                        selectedContextNote && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            role: "status",
                                            className: "flex items-center justify-between gap-3 rounded-xl border border-[#088395]/25 bg-[#088395]/8 px-3.5 py-2.5 text-xs font-medium text-[#0A2239] dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: selectedContextNote
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 335,
                                                    columnNumber: 21
                                                }, this),
                                                onClearContextNote && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: onClearContextNote,
                                                    "aria-label": "Clear selected tool",
                                                    className: "shrink-0 rounded-md p-0.5 text-slate-500 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white cursor-pointer",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                        className: "h-3.5 w-3.5",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                        lineNumber: 343,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 337,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 331,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            htmlFor: "lead-full-name",
                                                            className: "block text-xs font-semibold text-[#0A2239] dark:text-slate-200",
                                                            children: "Full Name"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 350,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            id: "lead-full-name",
                                                            type: "text",
                                                            value: form.fullName,
                                                            onChange: (e)=>setForm((f)=>({
                                                                        ...f,
                                                                        fullName: e.target.value
                                                                    })),
                                                            placeholder: "Amara Okafor",
                                                            className: "mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324]/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 356,
                                                            columnNumber: 21
                                                        }, this),
                                                        errors.fullName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            role: "alert",
                                                            className: "mt-1 text-xs text-red-600 dark:text-red-400",
                                                            children: errors.fullName
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 365,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 349,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            htmlFor: "lead-email",
                                                            className: "block text-xs font-semibold text-[#0A2239] dark:text-slate-200",
                                                            children: "Work Email"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 372,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            id: "lead-email",
                                                            type: "email",
                                                            value: form.email,
                                                            onChange: (e)=>setForm((f)=>({
                                                                        ...f,
                                                                        email: e.target.value
                                                                    })),
                                                            placeholder: "amara@company.com",
                                                            className: "mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324]/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 378,
                                                            columnNumber: 21
                                                        }, this),
                                                        errors.email && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            role: "alert",
                                                            className: "mt-1 text-xs text-red-600 dark:text-red-400",
                                                            children: errors.email
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 387,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 371,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 348,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            htmlFor: "lead-organisation",
                                                            className: "block text-xs font-semibold text-[#0A2239] dark:text-slate-200",
                                                            children: "Organisation"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 396,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            id: "lead-organisation",
                                                            type: "text",
                                                            value: form.organisation,
                                                            onChange: (e)=>setForm((f)=>({
                                                                        ...f,
                                                                        organisation: e.target.value
                                                                    })),
                                                            placeholder: "Meridian Advisory Group",
                                                            className: "mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324]/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 402,
                                                            columnNumber: 21
                                                        }, this),
                                                        errors.organisation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            role: "alert",
                                                            className: "mt-1 text-xs text-red-600 dark:text-red-400",
                                                            children: errors.organisation
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 411,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 395,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            htmlFor: "lead-module",
                                                            className: "block text-xs font-semibold text-[#0A2239] dark:text-slate-200",
                                                            children: "Primary Module"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 418,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            id: "lead-module",
                                                            value: form.moduleInterest,
                                                            onChange: (e)=>setForm((f)=>({
                                                                        ...f,
                                                                        moduleInterest: e.target.value
                                                                    })),
                                                            className: "mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324] dark:text-white dark:focus:border-cyan-400",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "Eluntra Present",
                                                                    children: "Eluntra Present (DOCX to PPTX)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 430,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "Eluntra PDF",
                                                                    children: "Eluntra PDF Suite"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 431,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "Eluntra Design",
                                                                    children: "Eluntra Design & Brand Kits"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 432,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "Eluntra Image & Video",
                                                                    children: "Eluntra Image & Video"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 433,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "Full Platform",
                                                                    children: "Full Enterprise Workspace"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                                    lineNumber: 434,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 424,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 417,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 394,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    htmlFor: "lead-team",
                                                    className: "block text-xs font-semibold text-[#0A2239] dark:text-slate-200",
                                                    children: "Team Size"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 440,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    id: "lead-team",
                                                    value: form.teamSize,
                                                    onChange: (e)=>setForm((f)=>({
                                                                ...f,
                                                                teamSize: e.target.value
                                                            })),
                                                    className: "mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324] dark:text-white dark:focus:border-cyan-400",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "1-10",
                                                            children: "1 – 10 users"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 452,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "11-50",
                                                            children: "11 – 50 users"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 453,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "51-250",
                                                            children: "51 – 250 users"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 454,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "250+",
                                                            children: "250+ enterprise seats"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                            lineNumber: 455,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                    lineNumber: 446,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 439,
                                            columnNumber: 17
                                        }, this),
                                        submitError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            role: "alert",
                                            className: "text-xs font-medium text-red-600 dark:text-red-400",
                                            children: submitError
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 460,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pt-2",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$ChromaticButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChromaticButton"], {
                                                type: "submit",
                                                disabled: submitting,
                                                className: "rounded-xl px-6 py-3 disabled:opacity-60",
                                                children: [
                                                    submitting ? 'Submitting Request...' : 'Request Enterprise Demo',
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        className: "h-4 w-4",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                        lineNumber: 472,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                                lineNumber: 466,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                            lineNumber: 465,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                    lineNumber: 329,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                                lineNumber: 287,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                        lineNumber: 253,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing/PricingAndContact.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landing/PricingAndContact.tsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/ScrollReveal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ScrollReveal",
    ()=>ScrollReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function ScrollReveal({ children, delay = 0, y = 22, className = '' }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (visible) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setVisible(true);
            return;
        }
        const node = ref.current;
        if (!node) return;
        const observer = new IntersectionObserver((entries)=>{
            if (entries.some((entry)=>entry.isIntersecting)) {
                setVisible(true);
                observer.disconnect();
            }
        }, {
            threshold: 0.08,
            rootMargin: '0px 0px -36px 0px'
        });
        observer.observe(node);
        return ()=>observer.disconnect();
    }, [
        visible
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: className,
        style: {
            opacity: visible ? 1 : 0,
            transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
            transition: `opacity 620ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 680ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
            willChange: visible ? 'auto' : 'opacity, transform'
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/landing/ScrollReveal.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/landing/ToolsDirectory.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ToolsDirectory",
    ()=>ToolsDirectory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/seoTools.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$DepthFieldCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/reactdrops/DepthFieldCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/landing/ScrollReveal.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const FILTER_TABS = [
    {
        value: 'All Tools',
        label: 'All Tools'
    },
    {
        value: 'PDF Tools',
        label: 'PDF'
    },
    {
        value: 'Image Tools',
        label: 'Image'
    },
    {
        value: 'Video Tools',
        label: 'Video'
    },
    {
        value: 'Presentations & Design',
        label: 'Slides & Design'
    }
];
function ToolsDirectory({ onLaunchTool }) {
    const [activeFilter, setActiveFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All Tools');
    const visibleTools = activeFilter === 'All Tools' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOLS"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOLS"].filter((tool)=>tool.category === activeFilter);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "tools",
        className: "relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 bg-[#F7FAFC] py-20 transition-colors dark:border-white/10 dark:bg-[#07101E] lg:py-24",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "animate-orb-drift pointer-events-none absolute top-10 right-1/4 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl dark:bg-cyan-500/10"
            }, void 0, false, {
                fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 mx-auto max-w-[1200px] px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                        className: "flex flex-col justify-between gap-6 lg:flex-row lg:items-end",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-w-2xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-medium text-[#088395] dark:text-cyan-400",
                                        children: "01. Popular Tools"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                        lineNumber: 45,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-4xl",
                                        style: {
                                            textWrap: 'balance'
                                        },
                                        children: [
                                            "Every everyday PDF, image, video, and slide tool",
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-slate-400 dark:text-slate-500",
                                                children: "in one place."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                                lineNumber: 53,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                        lineNumber: 48,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300",
                                        children: "Jump straight to the exact task you need—from converting images to PDF and merging documents to shrinking heavy videos and turning Word files into PowerPoint decks."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                        lineNumber: 55,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "tablist",
                                "aria-label": "Filter everyday tools by category",
                                className: "inline-flex max-w-full shrink-0 flex-wrap items-center gap-1 rounded-xl border border-slate-200/80 bg-white/70 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/5 sm:flex-nowrap",
                                children: FILTER_TABS.map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "tab",
                                        "aria-selected": activeFilter === tab.value,
                                        onClick: ()=>setActiveFilter(tab.value),
                                        className: `rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${activeFilter === tab.value ? 'bg-[#0A2239] text-white shadow-xs dark:bg-cyan-400 dark:text-[#050C16]' : 'text-slate-600 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white'}`,
                                        children: tab.label
                                    }, tab.value, false, {
                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                        lineNumber: 68,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
                        children: visibleTools.map((tool, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$landing$2f$ScrollReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollReveal"], {
                                delay: index % 4 * 55,
                                y: 18,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$reactdrops$2f$DepthFieldCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DepthFieldCard"], {
                                    className: "h-full",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>onLaunchTool(tool),
                                        className: "group/card flex h-full w-full flex-col justify-between p-5 text-left cursor-pointer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-medium text-slate-500 dark:text-slate-400",
                                                        children: tool.category
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                                        lineNumber: 97,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-1.5 font-display text-base font-bold text-[#0A2239] transition-colors group-hover/card:text-[#088395] dark:text-white dark:group-hover/card:text-cyan-300",
                                                        children: tool.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                                        lineNumber: 100,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300",
                                                        children: tool.shortDesc
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                                        lineNumber: 103,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                                lineNumber: 96,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#088395] dark:text-cyan-400",
                                                children: [
                                                    "Open Tool",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        className: "h-3.5 w-3.5 transition-transform duration-200 group-hover/card:translate-x-1",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                                        lineNumber: 110,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                                lineNumber: 108,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                        lineNumber: 91,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                    lineNumber: 90,
                                    columnNumber: 15
                                }, this)
                            }, tool.id, false, {
                                fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-8 text-xs text-slate-500 dark:text-slate-400",
                        children: [
                            "Categories: ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoTools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_TOOL_CATEGORIES"].join(' · '),
                            " — click any tool to start immediately."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landing/ToolsDirectory.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/reactdrops/ChromaticButton.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ChromaticButton",
    ()=>ChromaticButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
function ChromaticButton({ children, variant = 'primary', className = '', ...props }) {
    const baseSurface = variant === 'teal' ? 'bg-[#088395] hover:bg-[#0A2239] text-white border-cyan-300/30' : 'bg-[#0A2239] hover:bg-[#0D2E4C] text-white border-cyan-400/25';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ...props,
        className: `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border px-5 py-2.5 text-sm font-semibold transition-all duration-150 ease-out active:scale-[0.985] whitespace-nowrap shrink-0 cursor-pointer ${baseSurface} ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
            }, void 0, false, {
                fileName: "[project]/src/components/reactdrops/ChromaticButton.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-60 transition-opacity duration-150 group-hover:opacity-100"
            }, void 0, false, {
                fileName: "[project]/src/components/reactdrops/ChromaticButton.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "relative z-10 inline-flex items-center gap-2",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/reactdrops/ChromaticButton.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/reactdrops/ChromaticButton.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/reactdrops/DepthFieldCard.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DepthFieldCard",
    ()=>DepthFieldCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function DepthFieldCard({ children, className = '' }) {
    const [coords, setCoords] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    function handleMouseMove(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onMouseMove: handleMouseMove,
        onMouseLeave: ()=>setCoords(null),
        className: `glass-prism relative overflow-hidden rounded-2xl border border-slate-200/80 transition-all duration-200 hover:border-[#088395]/55 dark:border-white/10 dark:hover:border-cyan-400/45 ${className}`,
        children: [
            coords && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-0 transition-opacity duration-200",
                style: {
                    background: `radial-gradient(300px circle at ${coords.x}px ${coords.y}px, rgba(14, 165, 183, 0.14), rgba(56, 189, 248, 0.04) 45%, transparent 72%)`
                }
            }, void 0, false, {
                fileName: "[project]/src/components/reactdrops/DepthFieldCard.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 h-full",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/reactdrops/DepthFieldCard.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/reactdrops/DepthFieldCard.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/reactdrops/LiquidGlassOrb.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LiquidGlassOrb",
    ()=>LiquidGlassOrb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function LiquidGlassOrb({ activeLabel, isAiMode }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex h-24 w-24 shrink-0 items-center justify-center",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute inset-1 rounded-full blur-xl transition-opacity duration-300 ${isAiMode ? 'bg-gradient-to-tr from-[#088395]/65 via-cyan-300/45 to-sky-200/35 opacity-90' : 'bg-gradient-to-tr from-slate-400/35 via-[#088395]/40 to-teal-200/30 opacity-75'}`
            }, void 0, false, {
                fileName: "[project]/src/components/reactdrops/LiquidGlassOrb.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-gradient-to-br from-[#0EA5B7]/45 via-[#088395]/30 to-[#061524]/90 shadow-inner backdrop-blur-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute -top-3 -left-3 h-12 w-12 rounded-full bg-white/25 blur-md transition-transform duration-500",
                        style: {
                            transform: isAiMode ? 'translate(8px, 6px) scale(1.1)' : 'translate(2px, 2px) scale(0.95)'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/reactdrops/LiquidGlassOrb.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute -right-2 -bottom-2 h-11 w-11 rounded-full bg-cyan-300/35 blur-md transition-transform duration-500",
                        style: {
                            transform: isAiMode ? 'translate(-6px, -6px) scale(1.15)' : 'translate(0, 0) scale(0.9)'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/reactdrops/LiquidGlassOrb.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "relative z-10 font-display text-[11px] font-bold tracking-[0.14em] text-white/95",
                        children: activeLabel
                    }, void 0, false, {
                        fileName: "[project]/src/components/reactdrops/LiquidGlassOrb.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/reactdrops/LiquidGlassOrb.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/reactdrops/LiquidGlassOrb.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/viewport-playback.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createViewportPlayback",
    ()=>createViewportPlayback
]);
/** IntersectionObserver also clips against ancestor scrollports, not just its root. */ function verticalVisibleBounds(element, rootBounds) {
    let top = rootBounds?.top ?? 0;
    let bottom = rootBounds?.bottom ?? innerHeight;
    for(let parent = element.parentElement; parent; parent = parent.parentElement){
        if (!/^(auto|scroll|hidden|clip)$/.test(getComputedStyle(parent).overflowY)) continue;
        const bounds = parent.getBoundingClientRect();
        const scale = parent.offsetHeight ? bounds.height / parent.offsetHeight : 1;
        const clipTop = bounds.top + parent.clientTop * scale;
        top = Math.max(top, clipTop);
        bottom = Math.min(bottom, clipTop + parent.clientHeight * scale);
    }
    return {
        top,
        bottom
    };
}
function createViewportPlayback(element, { viewportStart = 85, viewportStartUp, once = true, played: initiallyPlayed = false, play, reset, finish, isPlaying = ()=>false, entryElement = element, entrySide = null }) {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let played = initiallyPlayed, armed = !initiallyPlayed, disposed = false;
    let side = entrySide;
    let frame = 0, generation = 0;
    let observers = [];
    const stop = ()=>{
        generation++;
        cancelAnimationFrame(frame);
        observers.forEach((observer)=>observer.disconnect());
        observers = [];
    };
    const markPlayed = ()=>{
        played = true;
        armed = false;
    };
    const observe = ()=>{
        stop();
        if (disposed || motion.matches || once && played) return;
        if (typeof IntersectionObserver === 'undefined') {
            markPlayed();
            play();
            return;
        }
        const down = Number.isFinite(viewportStart) ? Math.min(100, Math.max(1, viewportStart)) : 85;
        const up = typeof viewportStartUp === 'number' && Number.isFinite(viewportStartUp) ? Math.min(100, Math.max(0, viewportStartUp)) : 100 - down;
        const run = generation;
        const intersections = {};
        const evaluate = ()=>{
            if (disposed || motion.matches || run !== generation) return;
            if (intersections.visible === false) {
                if (!once) {
                    const shouldReset = !armed || played || isPlaying();
                    played = false;
                    armed = true;
                    if (shouldReset) reset();
                }
            } else if (intersections.visible && armed && side && intersections[side] && !isPlaying()) {
                markPlayed();
                play();
                if (once) stop();
            }
        };
        const watch = (key, rootMargin)=>{
            const observer = new IntersectionObserver((entries)=>{
                if (disposed || run !== generation) return;
                const entry = entries.at(-1);
                if (!entry) return;
                intersections[key] = entry.isIntersecting;
                if (key === 'visible') {
                    if (!entry.isIntersecting) {
                        // A gallery can leave a nested scrollport while its bounds are still
                        // inside the browser viewport. Remember the actual side it left.
                        const { top, bottom } = verticalVisibleBounds(element, entry.rootBounds);
                        if (entry.boundingClientRect.bottom <= top) side = 'above';
                        else if (entry.boundingClientRect.top >= bottom) side = 'below';
                    } else if (!side) {
                        // Initially visible content may already be past the downward entry line.
                        // Upward entry requires having observed the element leave above first.
                        side = 'below';
                    }
                }
                // Batch observers so delivery order cannot trigger a spurious play/reset.
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(evaluate);
            }, {
                rootMargin,
                threshold: 0
            });
            observers.push(observer);
            observer.observe(key === 'visible' ? element : entryElement);
        };
        watch('visible', '0px');
        watch('below', `0px 0px -${innerHeight * (1 - down / 100)}px 0px`);
        watch('above', `-${innerHeight * up / 100}px 0px 0px 0px`);
    };
    const onMotion = ()=>{
        if (motion.matches) {
            stop();
            finish();
        } else observe();
    };
    window.addEventListener('resize', observe);
    motion.addEventListener('change', onMotion);
    if (motion.matches) finish();
    else observe();
    return {
        markPlayed,
        getEntrySide: ()=>side,
        disconnect: ()=>{
            disposed = true;
            stop();
            window.removeEventListener('resize', observe);
            motion.removeEventListener('change', onMotion);
        }
    };
}
}),"[project]/src/data/eluntraData.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CORPORATE_TEMPLATES",
    ()=>CORPORATE_TEMPLATES,
    "CUSTOMER_OUTCOMES",
    ()=>CUSTOMER_OUTCOMES,
    "ELUNTRA_LOGO_LOCKUP",
    ()=>ELUNTRA_LOGO_LOCKUP,
    "ELUNTRA_LOGO_MARK",
    ()=>ELUNTRA_LOGO_MARK,
    "FLAGSHIP_WORKFLOW_STEPS",
    ()=>FLAGSHIP_WORKFLOW_STEPS,
    "INITIAL_BRAND_PROFILES",
    ()=>INITIAL_BRAND_PROFILES,
    "INITIAL_CREDIT_LEDGER",
    ()=>INITIAL_CREDIT_LEDGER,
    "INITIAL_DESIGN_ARTIFACT",
    ()=>INITIAL_DESIGN_ARTIFACT,
    "INITIAL_JOBS",
    ()=>INITIAL_JOBS,
    "INITIAL_PRESENTATIONS",
    ()=>INITIAL_PRESENTATIONS,
    "INITIAL_WORKSPACE_FILES",
    ()=>INITIAL_WORKSPACE_FILES,
    "MICROSERVICES_CATALOG",
    ()=>MICROSERVICES_CATALOG,
    "PRICING_TIERS",
    ()=>PRICING_TIERS
]);
const ELUNTRA_LOGO_MARK = '/assets/aistudio/logo_image_f58ada97.jpg';
const ELUNTRA_LOGO_LOCKUP = '/assets/aistudio/logo-image_ced4c9ea.jpg';
const CORPORATE_TEMPLATES = [
    {
        id: 'tpl-eluntra-teal',
        name: 'Eluntra Corporate Teal',
        organisation: 'Eluntra Workspace',
        primaryColor: '#0A2239',
        secondaryColor: '#088395',
        accentColor: '#0EA5B7',
        surfaceColor: '#FFFFFF',
        textColor: '#0F172A',
        headingFont: 'Plus Jakarta Sans',
        bodyFont: 'Plus Jakarta Sans',
        aspectRatio: '16:9',
        masterLayouts: 8,
        logoUrl: ELUNTRA_LOGO_MARK
    },
    {
        id: 'tpl-meridian-gold',
        name: 'Meridian Boardroom Navy & Gold',
        organisation: 'Meridian Advisory Group',
        primaryColor: '#0F1F3D',
        secondaryColor: '#B88933',
        accentColor: '#D4A84F',
        surfaceColor: '#FAFBFD',
        textColor: '#0F172A',
        headingFont: 'Plus Jakarta Sans',
        bodyFont: 'Plus Jakarta Sans',
        aspectRatio: '16:9',
        masterLayouts: 10
    },
    {
        id: 'tpl-nordic-slate',
        name: 'Nordic Precision Slate',
        organisation: 'Nordic Industrial Holdings',
        primaryColor: '#1E293B',
        secondaryColor: '#0284C7',
        accentColor: '#38BDF8',
        surfaceColor: '#F8FAFC',
        textColor: '#0F172A',
        headingFont: 'Plus Jakarta Sans',
        bodyFont: 'Plus Jakarta Sans',
        aspectRatio: '16:9',
        masterLayouts: 6
    }
];
const INITIAL_PRESENTATIONS = [
    {
        id: 'deck-q4-board',
        title: 'Q4 Executive Board Review',
        sourceFile: 'Q4_Board_Report_Final.docx',
        templateId: 'tpl-eluntra-teal',
        audience: 'Board of Directors',
        tone: 'Executive and data-backed',
        updatedAt: 'Today, 11:20 AM',
        slides: [
            {
                id: 'sl-1',
                kicker: 'Q4 2026 Board Briefing',
                title: 'Operating Margin Expansion & Regional Growth',
                keyMessage: 'Consolidated annual recurring revenue reached $18.4M with net retention at 119%.',
                layout: 'title',
                bullets: [
                    'Enterprise contracts accounted for 64% of new bookings in Q4',
                    'Document automation cut client turnaround times from 6 days to 14 hours',
                    'EMEA and North America teams expanded to 42 enterprise organisations'
                ],
                metricValue: '$18.4M',
                metricLabel: 'Annual Recurring Revenue',
                speakerNotes: 'Open by highlighting disciplined operating margin improvements alongside enterprise adoption across EMEA and North America.'
            },
            {
                id: 'sl-2',
                kicker: 'Commercial Performance',
                title: 'Enterprise Accounts Drove 64% of Net New ARR',
                keyMessage: 'Multi-seat organisation workspaces outperformed single-user subscriptions by 3.4x.',
                layout: 'metric',
                bullets: [
                    'Average enterprise seat count rose from 18 to 31 active users per tenant',
                    'Template governance reduced external agency slide spend by $420K annually',
                    'Gross revenue retention held steady at 96.2% across all paid tiers'
                ],
                metricValue: '+38.4%',
                metricLabel: 'Year-over-Year ARR Growth',
                speakerNotes: 'Walk through how reusable corporate PowerPoint templates became the strongest expansion driver in Q4.'
            },
            {
                id: 'sl-3',
                kicker: 'Operational Efficiency',
                title: 'Isolated Processing Workers Cut P95 Latency by 61%',
                keyMessage: 'Separating FFmpeg, PDF, and OOXML renderers eliminated cross-service bottlenecks.',
                layout: 'two-column',
                bullets: [
                    'PDF compression workers averaged 1.8 seconds for 25 MB board packs',
                    'Zero cross-service outages during peak month-end reporting windows',
                    'Credit reservation ledger prevented duplicate billing across 140K jobs'
                ],
                metricValue: '1.8s',
                metricLabel: 'Median 25 MB PDF Job Time',
                speakerNotes: 'Note that separating CPU-heavy FFmpeg and LibreOffice containers protected authentication and workspace APIs.'
            },
            {
                id: 'sl-4',
                kicker: '2027 Strategic Priorities',
                title: 'Three Execution Pillars for the Next Four Quarters',
                keyMessage: 'Scale OOXML template fidelity, launch enterprise SSO, and expand public developer APIs.',
                layout: 'summary',
                bullets: [
                    'Q1: Ship full chart & SmartArt preservation across uploaded corporate templates',
                    'Q2: Roll out SCIM directory sync and regional EU data residency buckets',
                    'Q3–Q4: Open public REST & webhook APIs for automated document workflows'
                ],
                speakerNotes: 'Close by confirming headcount allocation across Presentation Worker engineering and Enterprise Security.'
            }
        ]
    },
    {
        id: 'deck-architecture',
        title: 'Eluntra Distributed Platform Architecture',
        sourceFile: 'Eluntra_System_Architecture_v1.md',
        templateId: 'tpl-meridian-gold',
        audience: 'Engineering Leadership',
        tone: 'Technical and crisp',
        updatedAt: 'Yesterday, 4:05 PM',
        slides: [
            {
                id: 'sl-a1',
                kicker: 'System Blueprint',
                title: '14 Independent Microservices, One Unified Workspace',
                keyMessage: 'Strict database-per-service ownership paired with asynchronous event-driven workers.',
                layout: 'title',
                bullets: [
                    'Each business domain deploys, scales, and migrates its PostgreSQL schema independently',
                    'Private object storage handles binaries through short-lived signed upload URLs',
                    'Transactional outbox and idempotent consumers guarantee at-least-once event delivery'
                ],
                metricValue: '14',
                metricLabel: 'Bounded Microservices',
                speakerNotes: 'Emphasize that no service queries another service database directly.'
            },
            {
                id: 'sl-a2',
                kicker: 'AI Gateway & Billing',
                title: 'Centralized Model Routing with Ledger-Backed Credits',
                keyMessage: 'Deterministic file tools run on standard quotas while AI calls reserve credits upfront.',
                layout: 'metric',
                bullets: [
                    'Schema-validated JSON outputs protect slide planners from malformed LLM responses',
                    'Failed AI jobs automatically release credit reservations via saga compensation',
                    'Provider credentials stay strictly server-side behind the AI Gateway boundary'
                ],
                metricValue: '0',
                metricLabel: 'AI Credits for Deterministic PDF/Media Ops',
                speakerNotes: 'Clarify the distinction between deterministic workers and AI Gateway routes.'
            }
        ]
    }
];
const INITIAL_BRAND_PROFILES = [
    {
        id: 'brand-eluntra',
        name: 'Eluntra Corporate',
        industry: 'Productivity & AI Software',
        primaryColor: '#0A2239',
        secondaryColor: '#088395',
        accentColor: '#0EA5B7',
        surfaceColor: '#FFFFFF',
        typography: 'Plus Jakarta Sans (Display & Body)',
        logoUrl: ELUNTRA_LOGO_MARK,
        guidelines: 'Maintain 24px clear space around the orbital E mark. Pair deep midnight navy with clean white canvas and restrained ocean teal accents.'
    },
    {
        id: 'brand-meridian',
        name: 'Meridian Advisory',
        industry: 'Financial & Board Consulting',
        primaryColor: '#0F1F3D',
        secondaryColor: '#B88933',
        accentColor: '#D4A84F',
        surfaceColor: '#F8FAFC',
        typography: 'Plus Jakarta Sans (SemiBold & Regular)',
        guidelines: 'Use deep navy surfaces for executive covers with muted brushed gold hairlines and tabular financial figures.'
    },
    {
        id: 'brand-vanguard',
        name: 'Vanguard Clean Energy',
        industry: 'Infrastructure & Grid Systems',
        primaryColor: '#0F2922',
        secondaryColor: '#0D9488',
        accentColor: '#14B8A6',
        surfaceColor: '#F8FAFC',
        typography: 'Plus Jakarta Sans (Bold & Regular)',
        guidelines: 'High-contrast dark spruce typography on crisp neutral surfaces for technical briefs and investor decks.'
    }
];
const INITIAL_DESIGN_ARTIFACT = {
    id: 'des-01',
    brandId: 'brand-eluntra',
    format: 'Presentation Cover',
    kicker: 'Annual Executive Board Meeting · 2026',
    headline: 'Unified Digital Workspace & Global Operations Report',
    subheadline: 'Prepared for executive leadership and institutional partners across EMEA and North America.',
    footerNote: 'Confidential · Corporate Strategy Division',
    layoutStyle: 'editorial-split',
    rationale: 'Balanced asymmetric grid keeping the official brand mark anchored top-left with high-contrast navy typography and restrained ocean teal structure.'
};
const INITIAL_WORKSPACE_FILES = [
    {
        id: 'file-1',
        name: 'Q4_Executive_Board_Review.pptx',
        folder: 'Board Meetings',
        type: 'PPTX',
        sizeBytes: 4_820_000,
        updatedAt: 'Today, 11:20 AM',
        module: 'present',
        status: 'Exported'
    },
    {
        id: 'file-2',
        name: 'Annual_Compliance_Pack_Compressed.pdf',
        folder: 'Legal & Finance',
        type: 'PDF',
        sizeBytes: 1_720_000,
        updatedAt: 'Today, 10:04 AM',
        module: 'pdf',
        status: 'Compressed',
        reductionPercent: 90.6
    },
    {
        id: 'file-3',
        name: 'Q4_Board_Report_Final.docx',
        folder: 'Board Meetings',
        type: 'DOCX',
        sizeBytes: 2_310_000,
        updatedAt: 'Today, 09:42 AM',
        module: 'present',
        status: 'Ready'
    },
    {
        id: 'file-4',
        name: 'Keynote_Cover_Navy_Teal.png',
        folder: 'Brand Assets',
        type: 'PNG',
        sizeBytes: 890_000,
        updatedAt: 'Yesterday, 5:18 PM',
        module: 'design',
        status: 'Exported'
    },
    {
        id: 'file-5',
        name: 'Product_Walkthrough_1080p.mp4',
        folder: 'Marketing Media',
        type: 'MP4',
        sizeBytes: 14_600_000,
        updatedAt: 'Yesterday, 2:11 PM',
        module: 'video',
        status: 'Compressed',
        reductionPercent: 64.2
    }
];
const INITIAL_JOBS = [
    {
        id: 'job-9042',
        title: 'Convert Q4_Board_Report_Final.docx to 4-Slide PPTX',
        module: 'present',
        status: 'COMPLETED',
        progress: 100,
        currentStep: 'Export ready for download',
        createdAt: 'Today, 11:19 AM',
        executionMode: 'ai_assisted',
        creditsUsed: 8,
        outputSummary: '4 editable slides mapped to Eluntra Corporate Teal',
        steps: [
            {
                label: 'Document Uploaded',
                state: 'completed'
            },
            {
                label: 'DOCX Extracted',
                state: 'completed'
            },
            {
                label: 'AI Slide Outline',
                state: 'completed'
            },
            {
                label: 'Template Mapping',
                state: 'completed'
            },
            {
                label: 'Render Validation',
                state: 'completed'
            }
        ]
    },
    {
        id: 'job-9041',
        title: 'Compress Annual_Compliance_Pack.pdf (Compact)',
        module: 'pdf',
        status: 'COMPLETED',
        progress: 100,
        currentStep: 'Signed download URL issued',
        createdAt: 'Today, 10:04 AM',
        executionMode: 'deterministic',
        creditsUsed: 0,
        outputSummary: '18.4 MB → 1.72 MB (90.6% reduction)',
        steps: [
            {
                label: 'Signature Validation',
                state: 'completed'
            },
            {
                label: 'Stream Optimization',
                state: 'completed'
            },
            {
                label: 'Object Re-packing',
                state: 'completed'
            },
            {
                label: 'Private Storage Commit',
                state: 'completed'
            }
        ]
    }
];
const INITIAL_CREDIT_LEDGER = {
    allowance: 500,
    used: 42,
    reserved: 0,
    entries: [
        {
            id: 'led-3',
            idempotencyKey: 'cap-job-9042',
            timestamp: 'Today, 11:20 AM',
            type: 'CAPTURE',
            amount: 8,
            description: 'Eluntra Present — Q4 Executive Board Review (4 slides)',
            jobId: 'job-9042'
        },
        {
            id: 'led-2',
            idempotencyKey: 'cap-job-9038',
            timestamp: 'Yesterday, 5:18 PM',
            type: 'CAPTURE',
            amount: 6,
            description: 'Eluntra Design — Keynote Cover Brief & Brand Check',
            jobId: 'job-9038'
        },
        {
            id: 'led-1',
            idempotencyKey: 'alloc-nov-2026',
            timestamp: 'Nov 1, 2026',
            type: 'ALLOCATION',
            amount: 500,
            description: 'Business Workspace Monthly AI Credit Allocation'
        }
    ]
};
const FLAGSHIP_WORKFLOW_STEPS = [
    {
        id: 'step-1',
        number: '01',
        title: 'Upload & Extract',
        shortLabel: 'Upload & Extract',
        service: 'File Service + Presentation Worker',
        summary: 'Browser uploads directly to private S3/R2 storage via a short-lived signed URL. Presentation Worker extracts headings, paragraphs, tables, lists, and embedded figures using Mammoth.js and OOXML parsing.',
        inputs: [
            'Q4_Board_Report_Final.docx (2.31 MB)',
            'Verified MIME & binary signature'
        ],
        outputs: [
            'Structured JSON document tree (14 sections, 3 tables, 2 figures)'
        ],
        milestonePercent: 20
    },
    {
        id: 'step-2',
        number: '02',
        title: 'AI Slide Planning',
        shortLabel: 'AI Slide Plan',
        service: 'AI Gateway Service',
        summary: 'The AI Gateway routes extracted document structure to a schema-validated model, generating concise slide titles, key executive messages, bullet hierarchy, layout recommendations, and presenter speaker notes.',
        inputs: [
            'Target: 12 slides · Audience: Board · Tone: Executive'
        ],
        outputs: [
            'Schema-validated SlidePlan JSON · 12 credits reserved in Billing Ledger'
        ],
        milestonePercent: 45
    },
    {
        id: 'step-3',
        number: '03',
        title: 'Template Mapping',
        shortLabel: 'Template Mapping',
        service: 'Presentation Service',
        summary: 'Loads your organisation’s saved PowerPoint template profile—including slide masters, exact brand colours, header/footer geometry, typography tokens, and logo placement rules—and pairs each slide to a native layout.',
        inputs: [
            'Meridian_Corporate_2026.potx (10 master layouts)'
        ],
        outputs: [
            'Layout bindings verified · Navy #0A2239 & Teal #088395 locked'
        ],
        milestonePercent: 68
    },
    {
        id: 'step-4',
        number: '04',
        title: 'OOXML Generation',
        shortLabel: 'OOXML Build',
        service: 'Presentation Worker',
        summary: 'Constructs a genuinely editable Office Open XML (.pptx) presentation rather than flattening slides into static images. Preserves relationships, native text boxes, editable tables, charts, and speaker notes.',
        inputs: [
            'Bound SlidePlan + Corporate OOXML package components'
        ],
        outputs: [
            'Q4_Executive_Board_Review.pptx (4.82 MB editable)'
        ],
        milestonePercent: 86
    },
    {
        id: 'step-5',
        number: '05',
        title: 'Render Validation',
        shortLabel: 'Validation',
        service: 'Isolated LibreOffice Worker',
        summary: 'Renders high-resolution slide previews in an isolated Linux container to detect text overflow, missing media, broken XML relationships, or font substitution before issuing the signed download link.',
        inputs: [
            '12 rendered slide frames inspected'
        ],
        outputs: [
            '0 overflow warnings · Usage captured · Notification dispatched'
        ],
        milestonePercent: 100
    }
];
const CUSTOMER_OUTCOMES = [
    {
        metric: '6 days → 14 hrs',
        context: 'Board deck preparation time',
        quote: 'Our analysts used to spend two full days rebuilding formatting from Word reports into our corporate PowerPoint master. Eluntra preserves our navy-and-gold slide layouts on the first pass.',
        author: 'Amara Okafor',
        role: 'VP of Corporate Strategy',
        organisation: 'Meridian Advisory Group'
    },
    {
        metric: '90.6% reduction',
        context: 'Average PDF audit pack size',
        quote: 'External regulators reject attachments above 5 MB. Compressing 40-page financial filings down to under 2 MB with readable charts and clear before-and-after metrics eliminated our email bouncebacks.',
        author: 'Henrik Lindholm',
        role: 'Director of Operations',
        organisation: 'Nordic Industrial Holdings'
    },
    {
        metric: '1 workspace',
        context: 'Replaced 5 disconnected utilities',
        quote: 'Instead of paying for separate PDF compressors, image converters, slide generators, and brand portals, our regional marketing teams run every document and media job under one shared workspace.',
        author: 'Claire Deschamps',
        role: 'Head of Brand Operations',
        organisation: 'Solstice Infrastructure'
    }
];
const MICROSERVICES_CATALOG = [
    {
        id: 'svc-identity',
        name: 'Identity Service',
        category: 'Core Platform',
        database: 'identity_db',
        publicRoute: '/api/v1/auth',
        scalingPolicy: 'Horizontal stateless replicas',
        summary: 'Owns user registration, HTTP-only browser sessions, OAuth linking, MFA methods, and account security.',
        endpoints: [
            'POST /auth/register',
            'POST /auth/login',
            'POST /auth/refresh',
            'GET /users/me'
        ],
        tables: [
            'users',
            'credentials',
            'sessions',
            'oauth_accounts',
            'mfa_methods'
        ],
        events: [
            'user.registered',
            'user.session.revoked'
        ]
    },
    {
        id: 'svc-workspace',
        name: 'Workspace & Organisation',
        category: 'Core Platform',
        database: 'workspace_db',
        publicRoute: '/api/v1/workspaces',
        scalingPolicy: 'Horizontal stateless replicas',
        summary: 'Manages multi-tenant organisations, team workspaces, member invitations, and RBAC permission matrices (Owner to Viewer).',
        endpoints: [
            'POST /organisations',
            'POST /organisations/:id/invitations',
            'GET /workspaces',
            'PATCH /workspaces/:id'
        ],
        tables: [
            'organisations',
            'workspaces',
            'memberships',
            'invitations',
            'role_bindings'
        ],
        events: [
            'workspace.created',
            'member.role.updated'
        ]
    },
    {
        id: 'svc-project',
        name: 'Project Service',
        category: 'Core Platform',
        database: 'project_db',
        publicRoute: '/api/v1/projects',
        scalingPolicy: 'Horizontal stateless replicas',
        summary: 'Organises deliverables into shared folders, project workspaces, and scoped collaborator shares.',
        endpoints: [
            'POST /projects',
            'GET /projects/:id/folders',
            'POST /projects/:id/shares'
        ],
        tables: [
            'projects',
            'folders',
            'project_shares',
            'project_settings'
        ],
        events: [
            'project.created',
            'project.shared'
        ]
    },
    {
        id: 'svc-file',
        name: 'File Service',
        category: 'Core Platform',
        database: 'file_db',
        publicRoute: '/api/v1/files',
        scalingPolicy: 'Horizontal + signed S3/R2 direct upload',
        summary: 'Issues short-lived signed upload/download URLs, validates binary MIME signatures, manages versions, and enforces retention.',
        endpoints: [
            'POST /files/upload-session',
            'POST /files/:id/complete-upload',
            'GET /files/:id/download'
        ],
        tables: [
            'files',
            'file_versions',
            'upload_sessions',
            'storage_objects',
            'retention_records'
        ],
        events: [
            'file.uploaded',
            'file.deleted'
        ]
    },
    {
        id: 'svc-jobs',
        name: 'Job Orchestration',
        category: 'Core Platform',
        database: 'job_db',
        publicRoute: '/api/v1/jobs',
        scalingPolicy: 'Horizontal + RabbitMQ/NATS consumers',
        summary: 'Tracks asynchronous job lifecycles, milestone progress, idempotency keys, retries, cancellations, and multi-service sagas.',
        endpoints: [
            'POST /jobs',
            'GET /jobs/:id/progress',
            'POST /jobs/:id/cancel',
            'POST /jobs/:id/retry'
        ],
        tables: [
            'jobs',
            'job_steps',
            'job_events',
            'workflow_runs',
            'idempotency_records'
        ],
        events: [
            'job.progress.updated',
            'job.completed',
            'job.failed'
        ]
    },
    {
        id: 'svc-presentation',
        name: 'Presentation Service & Worker',
        category: 'Media & Document Workers',
        database: 'presentation_db',
        publicRoute: '/api/v1/presentations',
        scalingPolicy: 'CPU & queue-based isolated containers',
        summary: 'Manages decks, corporate OOXML templates, Mammoth.js DOCX extraction, PptxGenJS/OOXML assembly, and LibreOffice preview validation.',
        endpoints: [
            'POST /presentations/generate',
            'POST /presentations/convert-docx',
            'POST /templates',
            'GET /presentations/:id/preview'
        ],
        tables: [
            'presentations',
            'slides',
            'template_profiles',
            'speaker_notes',
            'presentation_versions'
        ],
        events: [
            'presentation.generation.requested',
            'presentation.generated',
            'presentation.failed'
        ]
    },
    {
        id: 'svc-pdf',
        name: 'PDF Service & Worker',
        category: 'Media & Document Workers',
        database: 'pdf_db',
        publicRoute: '/api/v1/pdf',
        scalingPolicy: 'CPU & queue-based isolated containers',
        summary: 'Runs deterministic PDF compression, merge, split, rotate, Word conversion, and OCR with verified byte-reduction reporting.',
        endpoints: [
            'POST /pdf/compress',
            'POST /pdf/merge',
            'POST /pdf/split',
            'POST /pdf/to-word'
        ],
        tables: [
            'pdf_operations',
            'pdf_operation_options'
        ],
        events: [
            'pdf.processing.requested',
            'pdf.processing.completed'
        ]
    },
    {
        id: 'svc-image',
        name: 'Image Service & Worker',
        category: 'Media & Document Workers',
        database: 'image_db',
        publicRoute: '/api/v1/images',
        scalingPolicy: 'CPU & queue-based Sharp workers',
        summary: 'Performs high-throughput compression, format conversion (JPG/PNG/WebP), cropping, resizing, batch jobs, and background removal.',
        endpoints: [
            'POST /images/compress',
            'POST /images/convert',
            'POST /images/resize',
            'POST /images/batch'
        ],
        tables: [
            'image_operations',
            'image_operation_options'
        ],
        events: [
            'image.processing.requested',
            'image.processing.completed'
        ]
    },
    {
        id: 'svc-video',
        name: 'Video Service & FFmpeg Worker',
        category: 'Media & Document Workers',
        database: 'video_db',
        publicRoute: '/api/v1/videos',
        scalingPolicy: 'Isolated high-memory FFmpeg Linux pools',
        summary: 'Executes video compression, format conversion, trimming, merging, audio extraction, mute, and GIF generation with strict resource caps.',
        endpoints: [
            'POST /videos/compress',
            'POST /videos/trim',
            'POST /videos/extract-audio',
            'POST /videos/to-gif'
        ],
        tables: [
            'video_operations',
            'video_operation_options'
        ],
        events: [
            'video.processing.requested',
            'video.processing.completed'
        ]
    },
    {
        id: 'svc-design',
        name: 'Design Service & Worker',
        category: 'Media & Document Workers',
        database: 'design_db',
        publicRoute: '/api/v1/designs',
        scalingPolicy: 'Queue & provider-capacity autoscaling',
        summary: 'Stores organisation brand profiles, extracted palettes, typography rules, conversational design briefs, and exported campaign assets.',
        endpoints: [
            'POST /designs/generate',
            'POST /designs/:id/edit',
            'POST /brand-profiles',
            'POST /brand-profiles/:id/assets'
        ],
        tables: [
            'design_projects',
            'design_briefs',
            'brand_profiles',
            'brand_assets',
            'design_versions'
        ],
        events: [
            'design.generation.requested',
            'design.generation.completed'
        ]
    },
    {
        id: 'svc-ai',
        name: 'AI Gateway Service',
        category: 'AI & Billing',
        database: 'ai_db',
        publicRoute: '/api/v1/ai',
        scalingPolicy: 'Provider-quota & request-rate aware',
        summary: 'Centralizes Gemini and OpenAI routing, prompt versioning, schema-enforced JSON validation, token telemetry, and failover retries.',
        endpoints: [
            'POST /ai/generate',
            'POST /ai/analyse-document',
            'POST /ai/create-slide-outline',
            'GET /ai/usage'
        ],
        tables: [
            'ai_requests',
            'model_routes',
            'prompt_versions',
            'provider_usage'
        ],
        events: [
            'ai.request.completed',
            'ai.provider.failover'
        ]
    },
    {
        id: 'svc-billing',
        name: 'Billing & Usage Ledger',
        category: 'AI & Billing',
        database: 'billing_db',
        publicRoute: '/api/v1/billing',
        scalingPolicy: 'Horizontal with serializable ledger controls',
        summary: 'Enforces subscription quotas and append-only AI credit reservations with idempotent capture on success and automatic release on failure.',
        endpoints: [
            'GET /billing/plans',
            'POST /billing/checkout',
            'GET /usage/credits',
            'GET /billing/invoices'
        ],
        tables: [
            'plans',
            'subscriptions',
            'invoices',
            'usage_ledger',
            'credit_reservations'
        ],
        events: [
            'usage.recorded',
            'credits.reserved',
            'credits.released'
        ]
    },
    {
        id: 'svc-notification',
        name: 'Notification Service',
        category: 'AI & Billing',
        database: 'notification_db',
        publicRoute: '/api/v1/notifications',
        scalingPolicy: 'Queue-based fan-out workers',
        summary: 'Delivers completion alerts, failed job notices, team workspace invitations, and security alerts via in-app SSE and email.',
        endpoints: [
            'GET /notifications',
            'PATCH /notifications/preferences'
        ],
        tables: [
            'notifications',
            'notification_deliveries',
            'notification_preferences'
        ],
        events: [
            'notification.requested',
            'notification.delivered'
        ]
    },
    {
        id: 'svc-audit',
        name: 'Audit Service',
        category: 'AI & Billing',
        database: 'audit_db',
        publicRoute: '/api/v1/audit',
        scalingPolicy: 'Append-only queue ingestion',
        summary: 'Records immutable security, permission, template modification, file deletion, and administrative billing logs per tenant.',
        endpoints: [
            'GET /audit/events',
            'GET /audit/export'
        ],
        tables: [
            'audit_events'
        ],
        events: [
            'audit.event.recorded'
        ]
    }
];
const PRICING_TIERS = [
    {
        id: 'tier-free',
        name: 'Free',
        audience: 'For individuals getting started',
        monthlyPrice: 0,
        description: 'Essential PDF, image, and presentation tools with private file storage.',
        ctaLabel: 'Start Free',
        limits: {
            aiCredits: '50 credits / mo',
            storage: '2 GB private',
            templates: '1 custom template',
            seats: '1 personal seat',
            workers: 'Standard speed'
        }
    },
    {
        id: 'tier-pro',
        name: 'Pro',
        audience: 'For solo consultants and creators',
        monthlyPrice: 29,
        description: 'Faster file processing, reusable brand kits, video compression, and more AI decks.',
        ctaLabel: 'Start Pro Trial',
        limits: {
            aiCredits: '500 credits / mo',
            storage: '50 GB private',
            templates: '10 slide templates',
            seats: '1 seat · all tools',
            workers: 'Priority speed'
        }
    },
    {
        id: 'tier-business',
        name: 'Business',
        audience: 'For growing teams',
        monthlyPrice: 79,
        description: 'Shared team folders, team permissions, brand kits, and priority processing.',
        ctaLabel: 'Choose Business',
        featured: true,
        limits: {
            aiCredits: '2,500 credits / mo',
            storage: '500 GB shared',
            templates: 'Unlimited kits',
            seats: 'Up to 15 seats',
            workers: 'High-speed queue'
        }
    },
    {
        id: 'tier-enterprise',
        name: 'Enterprise',
        audience: 'For large organisations',
        monthlyPrice: null,
        priceLabel: 'Custom',
        description: 'Custom storage limits, single sign-on, dedicated support, and locked company templates.',
        ctaLabel: 'Contact Sales',
        limits: {
            aiCredits: 'Custom volume',
            storage: 'Unlimited storage',
            templates: 'Company-wide kits',
            seats: 'Unlimited seats',
            workers: 'Dedicated speed'
        }
    }
];
}),"[project]/src/data/seoTools.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SEO_TOOLS",
    ()=>SEO_TOOLS,
    "SEO_TOOL_CATEGORIES",
    ()=>SEO_TOOL_CATEGORIES
]);
const SEO_TOOL_CATEGORIES = [
    'PDF Tools',
    'Image Tools',
    'Video Tools',
    'Presentations & Design'
];
const SEO_TOOLS = [
    // PDF Tools
    {
        id: 'tool-merge-pdf',
        label: 'Merge PDF',
        slug: '#merge-pdf',
        shortDesc: 'Combine multiple PDF documents into one ordered file in seconds.',
        category: 'PDF Tools',
        targetModule: 'pdf',
        subAction: 'merge',
        popular: true
    },
    {
        id: 'tool-compress-pdf',
        label: 'Compress PDF',
        slug: '#compress-pdf',
        shortDesc: 'Shrink large PDFs below email limits while keeping text sharp.',
        category: 'PDF Tools',
        targetModule: 'pdf',
        subAction: 'compress',
        popular: true
    },
    {
        id: 'tool-image-to-pdf',
        label: 'Convert Image to PDF',
        slug: '#image-to-pdf',
        shortDesc: 'Turn JPG, PNG, or WebP photos and scans into a single clean PDF.',
        category: 'PDF Tools',
        targetModule: 'pdf',
        subAction: 'image-to-pdf',
        popular: true
    },
    {
        id: 'tool-split-pdf',
        label: 'Split & Extract PDF Pages',
        slug: '#split-pdf',
        shortDesc: 'Pull out specific pages or separate appendices from long PDFs.',
        category: 'PDF Tools',
        targetModule: 'pdf',
        subAction: 'extract'
    },
    {
        id: 'tool-rotate-pdf',
        label: 'Rotate PDF Pages',
        slug: '#rotate-pdf',
        shortDesc: 'Fix sideways scans and re-orient pages permanently.',
        category: 'PDF Tools',
        targetModule: 'pdf',
        subAction: 'rotate'
    },
    // Image Tools
    {
        id: 'tool-compress-image',
        label: 'Compress Image',
        slug: '#compress-image',
        shortDesc: 'Reduce JPG, PNG, and WebP file size without visible quality loss.',
        category: 'Image Tools',
        targetModule: 'image',
        subAction: 'img-compress',
        popular: true
    },
    {
        id: 'tool-convert-image',
        label: 'Convert JPG / PNG / WebP',
        slug: '#convert-image',
        shortDesc: 'Switch images between WebP, PNG, and JPEG for faster web loading.',
        category: 'Image Tools',
        targetModule: 'image',
        subAction: 'img-convert'
    },
    {
        id: 'tool-resize-image',
        label: 'Resize & Rotate Image',
        slug: '#resize-image',
        shortDesc: 'Scale dimensions accurately for decks, web banners, and print.',
        category: 'Image Tools',
        targetModule: 'image',
        subAction: 'img-resize'
    },
    // Video Tools
    {
        id: 'tool-reduce-video',
        label: 'Reduce Video Size',
        slug: '#reduce-video-size',
        shortDesc: 'Compress heavy MP4 recordings for easy sharing on email and Slack.',
        category: 'Video Tools',
        targetModule: 'video',
        subAction: 'vid-compress',
        popular: true
    },
    {
        id: 'tool-video-gif',
        label: 'Video to GIF',
        slug: '#video-to-gif',
        shortDesc: 'Turn short product demos and clips into smooth looping GIFs.',
        category: 'Video Tools',
        targetModule: 'video',
        subAction: 'vid-gif'
    },
    {
        id: 'tool-extract-audio',
        label: 'Extract Audio from Video',
        slug: '#extract-audio',
        shortDesc: 'Pull a clean audio track from meetings, interviews, or recordings.',
        category: 'Video Tools',
        targetModule: 'video',
        subAction: 'vid-audio'
    },
    {
        id: 'tool-trim-video',
        label: 'Trim Video Clip',
        slug: '#trim-video',
        shortDesc: 'Cut start and end timestamps precisely without re-editing.',
        category: 'Video Tools',
        targetModule: 'video',
        subAction: 'vid-trim'
    },
    // Presentations & Design
    {
        id: 'tool-word-pptx',
        label: 'Convert Word to PowerPoint',
        slug: '#word-to-powerpoint',
        shortDesc: 'Turn DOCX reports and briefs into editable branded slide decks.',
        category: 'Presentations & Design',
        targetModule: 'present',
        subAction: 'docx-to-pptx',
        popular: true
    },
    {
        id: 'tool-ai-slides',
        label: 'AI Presentation Maker',
        slug: '#ai-presentation-maker',
        shortDesc: 'Draft structured slides and presenter notes using your company style.',
        category: 'Presentations & Design',
        targetModule: 'present',
        subAction: 'ai-deck'
    },
    {
        id: 'tool-cover-design',
        label: 'Presentation Cover Maker',
        slug: '#presentation-cover-maker',
        shortDesc: 'Design executive boardroom covers locked to your brand colours.',
        category: 'Presentations & Design',
        targetModule: 'design',
        subAction: 'design-cover'
    },
    {
        id: 'tool-flyer-design',
        label: 'Branded Flyer & Social Maker',
        slug: '#branded-flyer-maker',
        shortDesc: 'Create event flyers and social announcements from a single prompt.',
        category: 'Presentations & Design',
        targetModule: 'design',
        subAction: 'design-flyer'
    }
];
}),"[project]/src/hooks/useTheme.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
const STORAGE_KEY = 'eluntra-theme';
function useTheme() {
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('light');
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            if (saved === 'dark' || saved === 'light') {
                setTheme(saved);
            }
        } catch  {
        // Ignore storage access errors in restricted frames
        } finally{
            setHydrated(true);
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!hydrated) return;
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch  {
        // Ignore storage write errors
        }
    }, [
        theme,
        hydrated
    ]);
    function toggleTheme() {
        setTheme((prev)=>prev === 'dark' ? 'light' : 'dark');
    }
    return {
        theme,
        setTheme,
        toggleTheme
    };
}
}),"[project]/src/lib/eluntraLogic.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "calculatePlanPrice",
    ()=>calculatePlanPrice,
    "captureCredits",
    ()=>captureCredits,
    "classifyEluntraCommand",
    ()=>classifyEluntraCommand,
    "computeEyeOffset",
    ()=>computeEyeOffset,
    "deleteSlide",
    ()=>deleteSlide,
    "duplicateSlide",
    ()=>duplicateSlide,
    "estimatePdfCompression",
    ()=>estimatePdfCompression,
    "formatFileSize",
    ()=>formatFileSize,
    "getAvailableCredits",
    ()=>getAvailableCredits,
    "releaseCredits",
    ()=>releaseCredits,
    "reorderSlides",
    ()=>reorderSlides,
    "reserveCredits",
    ()=>reserveCredits,
    "validateLeadForm",
    ()=>validateLeadForm
]);
function formatFileSize(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    if (bytes < 1024) return `${Math.round(bytes)} B`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
    const mb = kb / 1024;
    if (mb < 1024) return `${mb.toFixed(mb >= 10 ? 1 : 2)} MB`;
    const gb = mb / 1024;
    return `${gb.toFixed(2)} GB`;
}
function calculatePlanPrice(monthlyPrice, cadence) {
    if (monthlyPrice === null) {
        return {
            displayMonthly: null,
            annualTotal: null,
            yearlySavings: 0
        };
    }
    if (monthlyPrice === 0) {
        return {
            displayMonthly: 0,
            annualTotal: 0,
            yearlySavings: 0
        };
    }
    if (cadence === 'monthly') {
        return {
            displayMonthly: monthlyPrice,
            annualTotal: monthlyPrice * 12,
            yearlySavings: 0
        };
    }
    const discountedMonthly = Math.round(monthlyPrice * 0.8);
    const annualTotal = discountedMonthly * 12;
    const yearlySavings = monthlyPrice * 12 - annualTotal;
    return {
        displayMonthly: discountedMonthly,
        annualTotal,
        yearlySavings
    };
}
function estimatePdfCompression(originalBytes, preset) {
    const safeOriginal = Math.max(originalBytes, 1024);
    const ratios = {
        balanced: {
            ratio: 0.24,
            qualityLabel: '150 DPI images · Crisp typography'
        },
        compact: {
            ratio: 0.094,
            qualityLabel: '96 DPI images · Email & web ready'
        },
        archive: {
            ratio: 0.56,
            qualityLabel: '300 DPI images · Print-grade fidelity'
        }
    };
    const { ratio, qualityLabel } = ratios[preset];
    const processedBytes = Math.max(Math.round(safeOriginal * ratio), 512);
    const savedBytes = Math.max(safeOriginal - processedBytes, 0);
    const reductionPercent = Number((savedBytes / safeOriginal * 100).toFixed(1));
    return {
        originalBytes: safeOriginal,
        processedBytes,
        savedBytes,
        reductionPercent,
        qualityLabel
    };
}
function classifyEluntraCommand(rawPrompt) {
    const text = rawPrompt.trim();
    const lower = text.toLowerCase();
    if (lower.includes('flyer') || lower.includes('cover') || lower.includes('poster') || lower.includes('social') || lower.includes('brand kit') || lower.includes('marketing material') || lower.includes('design') && !lower.includes('slide')) {
        return {
            targetModule: 'design',
            operationName: 'Generate Branded Visual Asset',
            requiresAi: true,
            estimatedCredits: 8,
            servicePath: 'API Gateway → Design Service → AI Gateway → Design Worker',
            summary: 'Loads your active organisation brand profile (logo, palette, typography), builds a structured design brief through the AI Gateway, and renders export-ready artwork.',
            steps: [
                'Retrieve active brand kit assets, palette tokens, and typography rules',
                'Compose structured layout brief through AI Gateway',
                'Render branded composition preserving logo clear-space and contrast',
                'Publish preview and downloadable high-resolution asset'
            ]
        };
    }
    if (lower.includes('slide') || lower.includes('pptx') || lower.includes('powerpoint') || lower.includes('presentation') || lower.includes('deck') || lower.includes('docx') || lower.includes('word document')) {
        const matchCount = lower.match(/(\d+)\s*slide/);
        const slides = matchCount ? Number(matchCount[1]) : 10;
        return {
            targetModule: 'present',
            operationName: lower.includes('rebrand') ? 'Rebrand Presentation Template' : `Generate ${slides}-Slide Deck`,
            requiresAi: true,
            estimatedCredits: Math.min(Math.max(Math.round(slides * 1.2), 6), 18),
            servicePath: 'API Gateway → Presentation Service → AI Gateway → Presentation Worker',
            summary: 'Extracts document structure, plans slide hierarchy through the AI Gateway, maps content to your saved corporate OOXML template, and validates slide rendering before PPTX export.',
            steps: [
                'Extract headings, tables, and visual structure from source file',
                'Generate schema-validated slide outline and speaker notes via AI Gateway',
                'Map each slide to corporate master layouts and brand typography',
                'Build editable PPTX package and inspect rendered slide previews'
            ]
        };
    }
    if (lower.includes('pdf') || lower.includes('merge') || lower.includes('split') || lower.includes('ocr') || lower.includes('below 2 mb')) {
        const isOcr = lower.includes('ocr') || lower.includes('scan') || lower.includes('extract');
        return {
            targetModule: 'pdf',
            operationName: lower.includes('merge') ? 'Merge PDF Documents' : lower.includes('split') ? 'Split PDF Pages' : isOcr ? 'PDF OCR & Text Extraction' : 'Compress PDF Document',
            requiresAi: false,
            estimatedCredits: 0,
            servicePath: 'API Gateway → PDF Service → Job Orchestration → PDF Worker',
            summary: 'Routes directly to isolated deterministic PDF workers without consuming AI credits. Reports exact original file size, processed output size, and percentage reduction.',
            steps: [
                'Validate file signature and create private upload session',
                'Queue deterministic job in PDF Worker container',
                'Execute lossless stream optimization and object re-packing',
                'Store processed PDF and generate signed download link'
            ]
        };
    }
    if (lower.includes('video') || lower.includes('mp4') || lower.includes('gif') || lower.includes('audio') || lower.includes('trim') || lower.includes('mute')) {
        return {
            targetModule: 'video',
            operationName: lower.includes('gif') ? 'Convert Video to GIF' : lower.includes('audio') ? 'Extract Audio Track' : 'Transcode & Compress Video',
            requiresAi: false,
            estimatedCredits: 0,
            servicePath: 'API Gateway → Video Service → Job Orchestration → FFmpeg Worker',
            summary: 'Dispatches media processing to resource-isolated Linux FFmpeg workers using standard processing quota rather than AI credits.',
            steps: [
                'Inspect video codec, bitrate, resolution, and frame rate',
                'Allocate isolated FFmpeg worker with CPU/memory caps',
                'Run transcoding pipeline and emit real-time milestone events',
                'Persist processed media to private object storage'
            ]
        };
    }
    if (lower.includes('image') || lower.includes('png') || lower.includes('jpg') || lower.includes('webp') || lower.includes('resize') || lower.includes('crop') || lower.includes('background')) {
        const needsAi = lower.includes('background') || lower.includes('enhance');
        return {
            targetModule: 'image',
            operationName: needsAi ? 'AI Background Removal & Enhancement' : 'Batch Image Optimization',
            requiresAi: needsAi,
            estimatedCredits: needsAi ? 4 : 0,
            servicePath: needsAi ? 'API Gateway → Image Service → AI Gateway → Image Worker' : 'API Gateway → Image Service → Sharp Image Worker',
            summary: needsAi ? 'Uses semantic foreground segmentation combined with Sharp post-processing to isolate subjects cleanly.' : 'Executes deterministic Sharp image conversion, resizing, and compression with zero AI credit usage.',
            steps: [
                'Verify image dimensions and color profile',
                needsAi ? 'Run subject segmentation mask via AI model' : 'Apply Sharp encoding and target dimensions',
                'Calculate original vs. optimized byte reduction',
                'Deliver processed image asset to My Files'
            ]
        };
    }
    return {
        targetModule: 'present',
        operationName: 'AI Document Understanding & Workflow',
        requiresAi: true,
        estimatedCredits: 6,
        servicePath: 'API Gateway → AI Gateway → Workspace Orchestrator',
        summary: 'Interprets your natural-language instruction through the central AI Gateway and prepares a structured workspace workflow.',
        steps: [
            'Parse intent and workspace permissions at API Gateway',
            'Reserve AI credits in append-only Billing Ledger',
            'Execute structured synthesis via AI Gateway',
            'Save output artifact and notify workspace activity feed'
        ]
    };
}
function getAvailableCredits(state) {
    return Math.max(state.allowance - state.used - state.reserved, 0);
}
function reserveCredits(state, amount, description, idempotencyKey, jobId) {
    if (amount <= 0) {
        return {
            state,
            ok: true
        };
    }
    if (state.entries.some((e)=>e.idempotencyKey === idempotencyKey)) {
        return {
            state,
            ok: true
        };
    }
    if (getAvailableCredits(state) < amount) {
        return {
            state,
            ok: false,
            reason: 'Insufficient AI credits remaining for this operation.'
        };
    }
    const entry = {
        id: `led_${state.entries.length + 1}_${idempotencyKey.slice(-4)}`,
        idempotencyKey,
        timestamp: new Date().toISOString(),
        type: 'RESERVE',
        amount,
        description,
        jobId
    };
    return {
        ok: true,
        state: {
            ...state,
            reserved: state.reserved + amount,
            entries: [
                entry,
                ...state.entries
            ]
        }
    };
}
function captureCredits(state, amount, description, idempotencyKey, jobId) {
    if (amount <= 0) return state;
    if (state.entries.some((e)=>e.idempotencyKey === idempotencyKey)) {
        return state;
    }
    const entry = {
        id: `led_${state.entries.length + 1}_${idempotencyKey.slice(-4)}`,
        idempotencyKey,
        timestamp: new Date().toISOString(),
        type: 'CAPTURE',
        amount,
        description,
        jobId
    };
    return {
        ...state,
        reserved: Math.max(state.reserved - amount, 0),
        used: state.used + amount,
        entries: [
            entry,
            ...state.entries
        ]
    };
}
function releaseCredits(state, amount, description, idempotencyKey, jobId) {
    if (amount <= 0) return state;
    if (state.entries.some((e)=>e.idempotencyKey === idempotencyKey)) {
        return state;
    }
    const entry = {
        id: `led_${state.entries.length + 1}_${idempotencyKey.slice(-4)}`,
        idempotencyKey,
        timestamp: new Date().toISOString(),
        type: 'RELEASE',
        amount,
        description,
        jobId
    };
    return {
        ...state,
        reserved: Math.max(state.reserved - amount, 0),
        entries: [
            entry,
            ...state.entries
        ]
    };
}
function reorderSlides(slides, fromIndex, toIndex) {
    if (fromIndex < 0 || toIndex < 0 || fromIndex >= slides.length || toIndex >= slides.length || fromIndex === toIndex) {
        return slides;
    }
    const next = [
        ...slides
    ];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    return next;
}
function duplicateSlide(slides, index, newId) {
    if (index < 0 || index >= slides.length) return slides;
    const source = slides[index];
    const copy = {
        ...source,
        id: newId,
        title: `${source.title} (Copy)`,
        bullets: [
            ...source.bullets
        ]
    };
    const next = [
        ...slides
    ];
    next.splice(index + 1, 0, copy);
    return next;
}
function deleteSlide(slides, index) {
    if (slides.length <= 1 || index < 0 || index >= slides.length) return slides;
    return slides.filter((_, i)=>i !== index);
}
function validateLeadForm(input) {
    const errors = {};
    if (!input.fullName.trim() || input.fullName.trim().length < 2) {
        errors.fullName = 'Enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!input.email.trim() || !emailRegex.test(input.email.trim())) {
        errors.email = 'Enter a valid work email address.';
    }
    if (!input.organisation.trim() || input.organisation.trim().length < 2) {
        errors.organisation = 'Enter your organisation or team name.';
    }
    return {
        valid: Object.keys(errors).length === 0,
        errors
    };
}
function computeEyeOffset(cursorX, cursorY, eyeX, eyeY, maxRadius = 3.2) {
    const dx = cursorX - eyeX;
    const dy = cursorY - eyeY;
    const distance = Math.hypot(dx, dy);
    if (!Number.isFinite(distance) || distance < 0.001) {
        return {
            x: 0,
            y: 0
        };
    }
    const safeMax = Math.max(maxRadius, 0);
    const clamped = Math.min(distance / 28, safeMax);
    const angle = Math.atan2(dy, dx);
    return {
        x: Number((Math.cos(angle) * clamped).toFixed(2)),
        y: Number((Math.sin(angle) * clamped).toFixed(2))
    };
}
})];})()

//# sourceMappingURL=src_1fk_h-mfsjoo7._.js.map