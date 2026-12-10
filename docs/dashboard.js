import { supabase } from "./supabase-client.js";

const usernameElements = document.querySelectorAll("[data-username]");
const userInitial = document.getElementById("userInitial");
const profileInitial = document.getElementById("profileInitial");
const sessionMessage = document.getElementById("sessionMessage");
const currentSection = document.getElementById("currentSection");
const greeting = document.getElementById("greeting");
const navigationItems = document.querySelectorAll(".nav-item[data-target]");
const portfolioSections = document.querySelectorAll(".portfolio-section");
const logoutButtons = [
    document.getElementById("logoutButton"),
    document.getElementById("topLogoutButton")
].filter(Boolean);
const projectModal = document.getElementById("projectModal");
const projectDialogKind = document.getElementById("projectDialogKind");
const projectDialogStatus = document.getElementById("projectDialogStatus");
const projectDialogDate = document.getElementById("projectDialogDate");
const projectDialogTitle = document.getElementById("projectDialogTitle");
const projectDialogSummary = document.getElementById("projectDialogSummary");
const projectDialogTags = document.getElementById("projectDialogTags");
const projectDialogFacts = document.getElementById("projectDialogFacts");
const projectDialogLinks = document.getElementById("projectDialogLinks");
const projectDemo = document.getElementById("projectDemo");
const projectCloseButton = projectModal.querySelector(".project-close");
const photoButtons = Array.from(document.querySelectorAll("[data-photo-index]"));
const photoLightbox = document.getElementById("photoLightbox");
const photoLightboxImage = document.getElementById("photoLightboxImage");
const photoLightboxTitle = document.getElementById("photoLightboxTitle");
const photoLightboxMeta = document.getElementById("photoLightboxMeta");
const photoLightboxCount = document.getElementById("photoLightboxCount");
const photoLightboxClose = photoLightbox.querySelector(".photo-lightbox-close");
const photoPrev = document.getElementById("photoPrev");
const photoNext = document.getElementById("photoNext");
const photoGallery = document.querySelector(".photo-gallery");
const photographySection = document.getElementById("photography");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const photoFocusCount = document.getElementById("photoFocusCount");
const photoFocusTitle = document.getElementById("photoFocusTitle");
const photoFocusMeta = document.getElementById("photoFocusMeta");
const timelineSection = document.getElementById("timeline");
const timelineBoard = document.getElementById("timelineBoard");
const timelineTrack = timelineBoard?.querySelector(".timeline-track");
const timelineEntries = timelineBoard ? Array.from(timelineBoard.querySelectorAll(".timeline-entry")) : [];
const heroBanner = document.getElementById("heroBanner");
const musicWidget = document.getElementById("musicWidget");
const musicPanelTrigger = document.getElementById("musicPanelTrigger");
const musicPopover = document.getElementById("musicPopover");
const musicStateLabel = document.getElementById("musicStateLabel");
const musicPopoverTitle = document.getElementById("musicPopoverTitle");
const musicPopoverSub = document.getElementById("musicPopoverSub");
const musicPlayBtn = document.getElementById("musicPlayBtn");
const musicPrev = document.getElementById("musicPrev");
const musicNext = document.getElementById("musicNext");
const musicVolume = document.getElementById("musicVolume");
const musicVolumeValue = document.getElementById("musicVolumeValue");
const musicVolumeIcon = document.getElementById("musicVolumeIcon");
const musicHint = document.getElementById("musicHint");
let timelineObserver = null;
let timelineFrame = null;

const projectData = {
    portfolio: {
        kind: "FEATURED WEB PROJECT",
        status: "持续开发",
        date: "2026.08 — NOW",
        title: "个人数字档案网站",
        summary: "一个需要登录后访问的个人展示网站。从认证流程、开场动画到分栏目个人档案，完整实践前端开发、云端认证和静态部署。",
        tags: ["HTML", "CSS", "JavaScript", "Supabase", "GitHub Pages"],
        facts: [
            ["目标", "建立一个便于他人了解我的长期个人数字档案。"],
            ["功能", "QQ邮箱验证码注册、登录鉴权、响应式布局、栏目切换和项目展示。"],
            ["设计", "使用灰红色拟物视觉体系，并通过轻量动画表达界面状态变化。"],
            ["职责", "需求规划、视觉设计、前端开发、Supabase配置和上线测试均独立完成。"]
        ],
        demo: {
            type: "concept",
            icon: "fa-solid fa-fingerprint",
            title: "你正在浏览这个项目",
            description: "当前个人档案网站本身就是该项目的在线成果，因此这里不重复嵌套页面。"
        },
        links: [
            ["查看 GitHub 仓库", "https://github.com/Code-Ju-221/My-first-Demo", "fa-brands fa-github"]
        ]
    },
    xiaozhi: {
        kind: "AI / IOT VOICE ASSISTANT",
        status: "持续完善",
        date: "2026.12",
        title: "ESP32-S3 小智语音助手",
        summary: "参考博主虾哥的小智语音助手方案，基于 ESP32-S3 搭建的桌面 AI 语音交互终端。接入云端服务与 DeepSeek V4 大模型，第一版已完成，演示视频为设备通过外接喇叭唱歌的实拍效果。",
        tags: ["ESP32-S3", "MAX98357A", "OLED", "DeepSeek V4", "AI / IoT"],
        facts: [
            ["硬件搭建", "以 ESP32-S3 为主控，搭配 MAX98357A 音频功放、外接腔体喇叭与 OLED 状态屏，在面包板上完成第一版原型搭建。"],
            ["云端方案", "复现接入博主虾哥的云端服务器，对话模型调用 DeepSeek V4。"],
            ["核心功能", "支持联网查询天气、日常语音问答交互以及唱歌/音频播放。"],
            ["当前进度", "第一版已完成并跑通语音交互与播放演示，代码仓库暂未公开，后续将继续完善功能。"]
        ],
        demo: {
            type: "video",
            src: "assets/xiaozhi-demo.mp4",
            title: "ESP32-S3 小智语音助手唱歌演示视频"
        },
        links: []
    },
    foundation: {
        kind: "LEARNING ARCHIVE",
        status: "持续更新",
        date: "STARTED 2026.08",
        title: "ESP32 基础学习记录",
        summary: "将 ESP32 学习过程中完成的基础实验按模块整理到 GitHub，用真实代码记录从外设控制到网络通信的学习过程。",
        tags: ["ESP32", "C", "PlatformIO", "Arduino IDE"],
        facts: [
            ["基础实验", "LED、按键、数码管、点阵屏、蜂鸣器、继电器与舵机控制。"],
            ["通信外设", "ADC、I²C、SPI、UART、Wi-Fi、SD卡和网络请求。"],
            ["控制能力", "PWM呼吸灯、外部中断、定时器中断、步进电机和PS2摇杆。"],
            ["记录方式", "每项实验保留独立代码目录，持续更新并形成可回看的学习路径。"]
        ],
        demo: {
            type: "concept",
            icon: "fa-solid fa-code-branch",
            title: "代码学习档案",
            description: "该项目以代码仓库为主要展示形式，进入仓库可以查看每项基础实验。"
        },
        links: [
            ["查看学习仓库", "https://github.com/Code-Ju-221/My-ESP32-Foundation", "fa-brands fa-github"]
        ]
    },
    eid: {
        kind: "IOT / EMBEDDED SYSTEM",
        status: "持续完善",
        date: "COMPLETED 2026.08",
        title: "ESP32 智能电子名片",
        summary: "一套由嵌入式终端、Supabase云数据库和Web管理端组成的智能电子名片系统。用户在网页修改资料，实体设备联网获取并分页显示最新内容。",
        tags: ["ESP32", "ST7735", "Supabase", "HTTPS", "REST", "JSON"],
        facts: [
            ["系统架构", "ESP32硬件终端 + Supabase云端 + 原生HTML/JavaScript管理端。"],
            ["硬件交互", "ST7735彩色屏展示姓名、联系方式、简介与荣誉，单按键切换页面。"],
            ["关键技术", "HTTPS/REST通信、JSON解析、中文点阵字库、Auth认证与RLS数据隔离。"],
            ["项目亮点", "名片内容与设备固件分离，云端修改资料后无需重新烧录程序。"],
            ["当前进度", "网页链路、Wi-Fi、屏幕显示与翻页已完成，设备读取云端数据仍在联调。"],
            ["参赛经历", "参加2026年西安理工大学理奥杯，获得软件类三等奖。"]
        ],
        demo: {
            type: "video",
            src: "assets/eid-demo.mp4",
            title: "ESP32智能电子名片演示视频"
        },
        links: [
            ["查看项目仓库", "https://github.com/Code-Ju-221/ESP32-Project1-E-ID", "fa-brands fa-github"]
        ]
    },
    birthday: {
        kind: "WEB ANIMATION",
        status: "已完成",
        date: "2026.11.02",
        title: "Happy Birthday Mom",
        summary: "一个为妈妈制作的轻量生日祝福网页，以动画蛋糕为视觉核心，用简单的前端代码表达祝福。",
        tags: ["HTML", "CSS", "Animation"],
        facts: [
            ["主题", "用网页形式制作一份可以直接打开观看的生日祝福。"],
            ["动画", "蛋糕的不同层级从页面上方依次落下，最终组合成完整蛋糕。"],
            ["特点", "内容简单直接，重点放在节奏明确的动画呈现。"],
            ["职责", "页面设计、动画实现和在线部署均独立完成。"]
        ],
        demo: {
            type: "iframe",
            src: "https://code-ju-221.github.io/Happy-Birthday-Mom/",
            title: "Happy Birthday Mom 在线演示"
        },
        links: [
            ["新窗口打开演示", "https://code-ju-221.github.io/Happy-Birthday-Mom/", "fa-solid fa-arrow-up-right-from-square"]
        ]
    },
    valentine: {
        kind: "INTERACTIVE WEB",
        status: "已完成",
        date: "2026.11.01",
        title: "Will You Be My Valentine",
        summary: "一个围绕 Yes 与 No 选择设计的趣味互动网页，通过按钮尺寸变化和确认动画让简单选择产生戏剧化反馈。",
        tags: ["HTML", "CSS", "JavaScript", "Interaction"],
        facts: [
            ["交互规则", "点击No后，No按钮逐渐变小，Yes按钮持续变大。"],
            ["确认反馈", "点击Yes后进入开心的庆祝动画。"],
            ["体验目标", "用直观、轻松的交互制造趣味和情绪变化。"],
            ["职责", "页面设计、交互逻辑和在线部署均独立完成。"]
        ],
        demo: {
            type: "iframe",
            src: "https://code-ju-221.github.io/will-you-be-my-valentine/",
            title: "Will You Be My Valentine 在线演示"
        },
        links: [
            ["新窗口打开演示", "https://code-ju-221.github.io/will-you-be-my-valentine/", "fa-solid fa-arrow-up-right-from-square"]
        ]
    }
};

let projectOpener = null;
let projectCloseTimer = null;
let photoOpener = null;
let photoCloseTimer = null;
let activePhotoIndex = 0;
let photographyMotionActive = false;
let photoParallaxFrame = null;
let pendingPhotoPointer = null;
const photoMotionTimers = new Array(photoButtons.length).fill(null);
const fullPhotoClip = "polygon(round 18px, 0 0, 50% 0, 100% 0, 100% 50%, 100% 100%, 50% 100%, 0 100%, 0 66%, 0 33%, 0 10%)";
const photoGeometryPresets = [
    { ratio: null, radius: null, clip: fullPhotoClip },
    { ratio: "1 / 1", radius: "0px", clip: fullPhotoClip },
    { ratio: "1 / 1", radius: "50%", clip: fullPhotoClip },
    { ratio: "1 / 1", radius: "0px", clip: "polygon(round 14px, 50% 0, 75% 25%, 100% 50%, 75% 75%, 50% 100%, 25% 75%, 0 50%, 12.5% 37.5%, 25% 25%, 37.5% 12.5%)" },
    { ratio: "1 / 1", radius: "0px", clip: "polygon(round 14px, 30% 0, 50% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%, 15% 15%)" },
    { ratio: "1 / 1", radius: "0px", clip: "polygon(round 16px, 25% 0, 50% 0, 75% 0, 100% 50%, 75% 100%, 50% 100%, 25% 100%, 0 50%, 12.5% 25%, 18% 12%)" },
    { ratio: "1 / 1", radius: "0px", clip: "polygon(round 18px, 50% 0, 62.5% 25%, 75% 50%, 87.5% 75%, 100% 100%, 75% 100%, 50% 100%, 25% 100%, 0 100%, 25% 50%)" },
    { ratio: "1 / 1", radius: "0px", clip: "polygon(round 16px, 50% 0, 75% 19%, 100% 38%, 91% 69%, 82% 100%, 50% 100%, 18% 100%, 9% 69%, 0 38%, 25% 19%)" },
    { ratio: "3 / 2", radius: "8px", clip: "polygon(round 14px, 16% 0, 50% 0, 84% 0, 92% 50%, 100% 100%, 66% 100%, 33% 100%, 0 100%, 8% 50%, 12% 25%)" },
    { ratio: "3 / 2", radius: "0px", clip: "polygon(round 14px, 16% 0, 50% 0, 100% 0, 92% 50%, 84% 100%, 42% 100%, 0 100%, 8% 50%, 12% 25%, 14% 12%)" },
    { ratio: "1 / 1", radius: "0px", clip: "polygon(round 10px, 50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)" },
    { ratio: "2 / 1", radius: "50%", clip: fullPhotoClip },
    { ratio: "4 / 3", radius: "50% 50% 18px 18px", clip: fullPhotoClip }
];
const photoMorphPresets = [
    {
        ratios: ["3 / 2", "8 / 5", "7 / 5"],
        radii: ["26px", "30px 68px 34px 52px", "58px 28px 72px 36px"],
        geometryPool: [0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    },
    {
        ratios: ["3 / 2", "5 / 4", "8 / 5"],
        radii: ["24px", "48% 52% 44% 56% / 42% 48% 52% 58%", "22px 58px 28px 46px"],
        geometryPool: [0, 0, 1, 2, 3, 4, 5, 7, 8, 9, 11, 12]
    },
    {
        ratios: ["3 / 2", "4 / 3", "8 / 5"],
        radii: ["23px", "44% 56% 50% 50% / 56% 42% 58% 44%", "62px 24px 48px 30px"],
        geometryPool: [0, 1, 2, 3, 4, 5, 6, 7, 10, 12]
    },
    {
        ratios: ["4 / 5", "3 / 4", "5 / 6"],
        radii: ["25px", "46% 54% 38% 62% / 34% 40% 60% 66%", "78px 30px 64px 36px"],
        geometryPool: [0, 1, 2, 3, 4, 5, 6, 7, 10, 12]
    },
    {
        ratios: ["4 / 3", "3 / 2", "5 / 4"],
        radii: ["25px", "30px 74px 28px 62px", "42% 58% 46% 54% / 54% 44% 56% 46%"],
        geometryPool: [0, 0, 1, 2, 3, 4, 5, 7, 8, 9, 11, 12]
    },
    {
        ratios: ["16 / 9", "2 / 1", "5 / 3"],
        radii: ["27px", "28px 82px 34px 66px", "64px 30px 76px 36px"],
        geometryPool: [0, 0, 8, 9, 11, 12]
    }
];

function goToLogin() {
    window.location.replace("index.html");
}

function setGreeting() {
    const hour = new Date().getHours();

    if (hour < 6) {
        greeting.textContent = "夜深了";
    } else if (hour < 12) {
        greeting.textContent = "早上好";
    } else if (hour < 18) {
        greeting.textContent = "下午好";
    } else {
        greeting.textContent = "晚上好";
    }
}

function showSection(sectionId, updateHistory = true) {
    const section = document.getElementById(sectionId);

    if (!section || !section.classList.contains("portfolio-section")) {
        return;
    }

    const label = section.dataset.sectionLabel;
    const alreadyActive = section.classList.contains("is-active");
    currentSection.textContent = label;

    portfolioSections.forEach((item) => {
        const isActive = item === section;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-hidden", String(!isActive));
    });

    navigationItems.forEach((item) => {
        const isActive = item.dataset.target === sectionId;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-current", isActive ? "page" : "false");
    });

    if (updateHistory && !alreadyActive) {
        window.history.pushState({ sectionId }, "", `#${sectionId}`);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
    updatePhotographyMotion(sectionId === "photography");
    updateTimelineState(sectionId === "timeline");

    window.requestAnimationFrame(() => {
        section.focus({ preventScroll: true });
    });
}

function randomBetween(minimum, maximum) {
    return minimum + Math.random() * (maximum - minimum);
}

function clearPhotoMotionTimers() {
    photoMotionTimers.forEach((timer, index) => {
        window.clearTimeout(timer);
        photoMotionTimers[index] = null;
    });
}

function resetPhotoParallax() {
    pendingPhotoPointer = null;

    if (photoParallaxFrame) {
        window.cancelAnimationFrame(photoParallaxFrame);
        photoParallaxFrame = null;
    }

    photoButtons.forEach((button) => {
        button.style.setProperty("--parallax-x", "0px");
        button.style.setProperty("--parallax-y", "0px");
    });

    photoGallery.style.setProperty("--spotlight-x", "50%");
    photoGallery.style.setProperty("--spotlight-y", "46%");
}

function setPhotoFocus(index) {
    const normalizedIndex = (index + photoButtons.length) % photoButtons.length;
    const focusedButton = photoButtons[normalizedIndex];
    const title = focusedButton.querySelector("strong").textContent;
    const meta = focusedButton.querySelector("small").textContent;

    photoButtons.forEach((button, buttonIndex) => {
        button.classList.toggle("is-photo-focus", buttonIndex === normalizedIndex);
    });

    photoGallery.classList.add("has-photo-focus");
    photoFocusCount.textContent = `${String(normalizedIndex + 1).padStart(2, "0")} / ${String(photoButtons.length).padStart(2, "0")}`;
    photoFocusTitle.textContent = title;
    photoFocusMeta.textContent = meta;
}

function clearPhotoFocus() {
    photoGallery.classList.remove("has-photo-focus");
    photoButtons.forEach((button) => button.classList.remove("is-photo-focus"));
}

function schedulePhotoDrift(button, index, delay = randomBetween(300, 2200)) {
    window.clearTimeout(photoMotionTimers[index]);

    photoMotionTimers[index] = window.setTimeout(() => {
        if (!photographyMotionActive) {
            return;
        }

        const compactLayout = window.matchMedia("(max-width: 720px)").matches;
        const horizontalRange = compactLayout ? 7 : 13 + (index % 3) * 3;
        const verticalRange = compactLayout ? 6 : 10 + (index % 2) * 4;
        const sizeRange = compactLayout ? 1.2 : 2.7;
        const duration = randomBetween(compactLayout ? 6.5 : 7.5, compactLayout ? 10 : 12.5);
        const isPaused = button.matches(":hover") || document.activeElement === button;
        const morphPreset = photoMorphPresets[index % photoMorphPresets.length];
        const geometryIndex = morphPreset.geometryPool[Math.floor(Math.random() * morphPreset.geometryPool.length)];
        const geometryPreset = photoGeometryPresets[geometryIndex];

        button.style.setProperty("--drift-duration", `${duration.toFixed(2)}s`);

        if (!isPaused) {
            button.style.setProperty("--drift-x", `${randomBetween(-horizontalRange, horizontalRange).toFixed(2)}px`);
            button.style.setProperty("--drift-y", `${randomBetween(-verticalRange, verticalRange).toFixed(2)}px`);
            button.style.setProperty("--size-delta", `${randomBetween(-sizeRange, sizeRange).toFixed(2)}%`);
            button.style.setProperty("--photo-morph-ratio", geometryPreset.ratio || morphPreset.ratios[Math.floor(Math.random() * morphPreset.ratios.length)]);
            button.style.setProperty("--photo-morph-radius", geometryPreset.radius || morphPreset.radii[Math.floor(Math.random() * morphPreset.radii.length)]);
            button.style.setProperty("--photo-clip", geometryPreset.clip);
        }

        schedulePhotoDrift(button, index, duration * 880);
    }, delay);
}

function startPhotographyMotion() {
    if (photographyMotionActive || reducedMotionQuery.matches) {
        return;
    }

    photographyMotionActive = true;
    photoButtons.forEach((button, index) => {
        schedulePhotoDrift(button, index);
    });
}

function stopPhotographyMotion() {
    photographyMotionActive = false;
    clearPhotoMotionTimers();
    resetPhotoParallax();

    photoButtons.forEach((button) => {
        button.style.setProperty("--drift-duration", "1.1s");
        button.style.setProperty("--drift-x", "0px");
        button.style.setProperty("--drift-y", "0px");
        button.style.removeProperty("--size-delta");
        button.style.removeProperty("--photo-morph-ratio");
        button.style.removeProperty("--photo-morph-radius");
        button.style.removeProperty("--photo-clip");
    });
}

function updatePhotographyMotion(isPhotographyActive = photographySection.classList.contains("is-active")) {
    if (isPhotographyActive && !reducedMotionQuery.matches) {
        startPhotographyMotion();
    } else {
        stopPhotographyMotion();
    }
}

function setupTimeline() {
    if (!timelineBoard) {
        return;
    }

    document.querySelectorAll("[data-timeline-count]").forEach((element) => {
        if (element.dataset.timelineCount === "entries") {
            element.textContent = String(timelineEntries.length);
        } else if (element.dataset.timelineCount === "awards") {
            element.textContent = String(timelineBoard.querySelectorAll(".timeline-award").length);
        }
    });

    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
        timelineEntries.forEach((entry) => entry.classList.add("is-visible"));
        return;
    }

    timelineBoard.classList.add("is-reveal-ready");
    timelineObserver = new IntersectionObserver((records) => {
        const appearing = records.filter((record) => record.isIntersecting).map((record) => record.target);

        appearing.forEach((entry, index) => {
            entry.style.setProperty("--reveal-delay", `${index * 90}ms`);
            entry.classList.add("is-visible");
            timelineObserver.unobserve(entry);
        });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
}

function updateTimelineProgress() {
    timelineFrame = null;

    if (!timelineTrack || !timelineSection.classList.contains("is-active")) {
        return;
    }

    const anchor = window.innerHeight * 0.6;
    const trackBounds = timelineTrack.getBoundingClientRect();
    const atPageEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const progress = atPageEnd
        ? 1
        : Math.min(Math.max((anchor - trackBounds.top) / Math.max(trackBounds.height, 1), 0), 1);

    timelineBoard.style.setProperty("--timeline-progress", progress.toFixed(4));

    timelineEntries.forEach((entry) => {
        const nodeBounds = entry.querySelector(".timeline-node").getBoundingClientRect();
        entry.classList.toggle("is-reached", atPageEnd || nodeBounds.top + nodeBounds.height / 2 <= anchor);
    });
}

function requestTimelineProgress() {
    if (!timelineFrame) {
        timelineFrame = window.requestAnimationFrame(updateTimelineProgress);
    }
}

function updateTimelineState(isTimelineActive) {
    if (!timelineBoard) {
        return;
    }

    if (!isTimelineActive) {
        timelineObserver?.disconnect();
        return;
    }

    if (timelineObserver) {
        timelineEntries.forEach((entry) => {
            entry.classList.remove("is-visible");
            entry.style.removeProperty("--reveal-delay");
            timelineObserver.observe(entry);
        });
    }

    requestTimelineProgress();
}

window.addEventListener("scroll", requestTimelineProgress, { passive: true });
window.addEventListener("resize", requestTimelineProgress);

photoGallery.addEventListener("pointermove", (event) => {
    if (!photographyMotionActive || reducedMotionQuery.matches || event.pointerType === "touch") {
        return;
    }

    const bounds = photoGallery.getBoundingClientRect();
    const pointerX = (event.clientX - bounds.left) / bounds.width;
    const pointerY = (event.clientY - bounds.top) / bounds.height;
    photoGallery.style.setProperty("--spotlight-x", `${(pointerX * 100).toFixed(2)}%`);
    photoGallery.style.setProperty("--spotlight-y", `${(pointerY * 100).toFixed(2)}%`);
    pendingPhotoPointer = {
        x: pointerX - .5,
        y: pointerY - .5
    };

    if (photoParallaxFrame) {
        return;
    }

    photoParallaxFrame = window.requestAnimationFrame(() => {
        const pointer = pendingPhotoPointer;
        photoParallaxFrame = null;

        if (!pointer) {
            return;
        }

        photoButtons.forEach((button, index) => {
            const depth = 4 + (index % 3) * 2.4;
            button.style.setProperty("--parallax-x", `${(pointer.x * depth).toFixed(2)}px`);
            button.style.setProperty("--parallax-y", `${(pointer.y * depth).toFixed(2)}px`);
        });
    });
});

photoGallery.addEventListener("pointerleave", () => {
    resetPhotoParallax();
    clearPhotoFocus();
});
window.addEventListener("resize", resetPhotoParallax);
reducedMotionQuery.addEventListener("change", () => updatePhotographyMotion());

navigationItems.forEach((item) => {
    item.addEventListener("click", () => {
        showSection(item.dataset.target);
    });
});

document.querySelectorAll("[data-scroll-to]").forEach((button) => {
    button.addEventListener("click", () => {
        showSection(button.dataset.scrollTo);
    });
});

document.getElementById("scrollTopButton").addEventListener("click", () => {
    showSection("home");
});

window.addEventListener("popstate", () => {
    const requestedSection = window.location.hash.slice(1) || "home";
    const sectionId = document.getElementById(requestedSection)?.classList.contains("portfolio-section")
        ? requestedSection
        : "home";
    showSection(sectionId, false);
});

function renderProjectDemo(demo) {
    projectDemo.replaceChildren();

    if (demo.type === "iframe") {
        const iframe = document.createElement("iframe");
        iframe.src = demo.src;
        iframe.title = demo.title;
        iframe.loading = "lazy";
        iframe.allow = "fullscreen";
        projectDemo.append(iframe);
        return;
    }

    if (demo.type === "video") {
        const video = document.createElement("video");
        video.src = demo.src;
        video.title = demo.title;
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;
        video.addEventListener("play", pauseMusicForVideo);
        video.addEventListener("pause", resumeMusicAfterVideo);
        video.addEventListener("ended", resumeMusicAfterVideo);
        projectDemo.append(video);
        return;
    }

    const concept = document.createElement("div");
    concept.className = "project-demo-concept";

    const icon = document.createElement("i");
    icon.className = demo.icon;
    const title = document.createElement("strong");
    title.textContent = demo.title;
    const description = document.createElement("p");
    description.textContent = demo.description;

    concept.append(icon, title, description);
    projectDemo.append(concept);
}

function openProject(projectId, opener) {
    const project = projectData[projectId];

    if (!project) {
        return;
    }

    window.clearTimeout(projectCloseTimer);
    projectOpener = opener;
    projectDialogKind.textContent = project.kind;
    projectDialogStatus.textContent = project.status;
    projectDialogDate.textContent = project.date;
    projectDialogTitle.textContent = project.title;
    projectDialogSummary.textContent = project.summary;

    projectDialogTags.replaceChildren(...project.tags.map((tag) => {
        const item = document.createElement("span");
        item.textContent = tag;
        return item;
    }));

    projectDialogFacts.replaceChildren(...project.facts.map(([term, description]) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = term;
        dd.textContent = description;
        row.append(dt, dd);
        return row;
    }));

    projectDialogLinks.replaceChildren(...project.links.map(([label, url, iconClass]) => {
        const link = document.createElement("a");
        const icon = document.createElement("i");
        const text = document.createElement("span");
        link.href = url;
        link.target = "_blank";
        link.rel = "noreferrer";
        icon.className = iconClass;
        text.textContent = label;
        link.append(icon, text);
        return link;
    }));

    renderProjectDemo(project.demo);
    projectModal.hidden = false;
    document.body.classList.add("modal-open");

    window.requestAnimationFrame(() => {
        projectModal.classList.add("is-open");
        projectCloseButton.focus();
    });
}

function closeProject() {
    if (projectModal.hidden) {
        return;
    }

    const activeVideo = projectDemo.querySelector("video");
    activeVideo?.pause();
    resumeMusicAfterVideo();

    projectModal.classList.remove("is-open");
    document.body.classList.remove("modal-open");

    projectCloseTimer = window.setTimeout(() => {
        projectModal.hidden = true;
        projectDemo.replaceChildren();
        projectOpener?.focus();
    }, 360);
}

document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
        openProject(button.dataset.project, button);
    });
});

document.querySelectorAll("[data-close-project]").forEach((button) => {
    button.addEventListener("click", closeProject);
});

function renderPhoto(index) {
    activePhotoIndex = (index + photoButtons.length) % photoButtons.length;
    const photoButton = photoButtons[activePhotoIndex];
    const sourceImage = photoButton.querySelector("img");

    photoLightboxImage.src = sourceImage.src;
    photoLightboxImage.alt = sourceImage.alt;
    photoLightboxTitle.textContent = photoButton.querySelector("strong").textContent;
    photoLightboxMeta.textContent = photoButton.querySelector("small").textContent;
    photoLightboxCount.textContent = `${String(activePhotoIndex + 1).padStart(2, "0")} / ${String(photoButtons.length).padStart(2, "0")}`;
}

function openPhoto(index, opener) {
    window.clearTimeout(photoCloseTimer);
    photoOpener = opener;
    renderPhoto(index);
    photoLightbox.hidden = false;
    document.body.classList.add("modal-open");

    window.requestAnimationFrame(() => {
        photoLightbox.classList.add("is-open");
        photoLightboxClose.focus();
    });
}

function closePhoto() {
    if (photoLightbox.hidden) {
        return;
    }

    photoLightbox.classList.remove("is-open");
    document.body.classList.remove("modal-open");

    photoCloseTimer = window.setTimeout(() => {
        photoLightbox.hidden = true;
        photoLightboxImage.removeAttribute("src");
        photoOpener?.focus();
    }, 360);
}

photoButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        openPhoto(index, button);
    });

    button.addEventListener("pointerenter", () => {
        setPhotoFocus(index);
    });

    button.addEventListener("focus", () => {
        setPhotoFocus(index);
    });

    button.addEventListener("blur", () => {
        clearPhotoFocus();
    });
});

document.querySelectorAll("[data-close-photo]").forEach((button) => {
    button.addEventListener("click", closePhoto);
});

photoPrev.addEventListener("click", () => {
    renderPhoto(activePhotoIndex - 1);
});

photoNext.addEventListener("click", () => {
    renderPhoto(activePhotoIndex + 1);
});

document.addEventListener("keydown", (event) => {
    if (!photoLightbox.hidden) {
        if (event.key === "Escape") {
            closePhoto();
        } else if (event.key === "ArrowLeft") {
            renderPhoto(activePhotoIndex - 1);
        } else if (event.key === "ArrowRight") {
            renderPhoto(activePhotoIndex + 1);
        }

        return;
    }

    if (event.key === "Escape" && !projectModal.hidden) {
        closeProject();
        return;
    }

    if (event.key === "Escape" && musicPopover && !musicPopover.hidden) {
        setMusicPopoverOpen(false);
    }
});

/* ---------- Hero Banner Light ---------- */
function setupHeroBanner() {
    if (!heroBanner || reducedMotionQuery.matches) {
        return;
    }

    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) {
        return;
    }

    heroBanner.addEventListener("pointermove", (event) => {
        const rect = heroBanner.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
        const y = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
        heroBanner.style.setProperty("--banner-x", `${x.toFixed(1)}%`);
        heroBanner.style.setProperty("--banner-y", `${y.toFixed(1)}%`);
    }, { passive: true });

    heroBanner.addEventListener("pointerleave", () => {
        heroBanner.style.setProperty("--banner-x", "72%");
        heroBanner.style.setProperty("--banner-y", "30%");
    });
}

/* ---------- Ambient Music Player ---------- */
// 默认第 1 首为《未闻花名》(secret base ～君がくれたもの～)：
// 若将原唱/翻唱 MP3 命名为 anohana.mp3 放入 docs/assets/，会自动优先播放该 MP3；未放置时自动演奏内置原调钢琴八音盒版。
const musicTracks = [
    {
        shortTitle: "未闻花名",
        title: "未闻花名 · secret base",
        subtitle: "钢琴八音盒",
        localSubtitle: "原声 MP3",
        src: "assets/anohana.mp3",
        preset: "secret-base",
        srcStatus: "unknown"
    },
    {
        shortTitle: "微光",
        title: "微光",
        subtitle: "极简氛围钢琴",
        preset: "felt-piano"
    },
    {
        shortTitle: "晚风",
        title: "晚风",
        subtitle: "Lo-Fi 轻雾电钢",
        preset: "rhodes-pad"
    }
];

const BGM_VOLUME_KEY = "archive_bgm_volume";
let activeTrackIndex = 0;
let isMusicPlaying = false;
let pausedByVideo = false;
let musicVolumeLevel = 0.35;
let audioCtx = null;
let masterGain = null;
let dryBus = null;
let reverbNode = null;
let delayNode = null;
let delayFeedback = null;
let synthTimer = null;
let synthStep = 0;
let htmlAudio = null;

function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
}

function createHallImpulse(context, duration = 2.6, decay = 2.8) {
    const length = Math.floor(context.sampleRate * duration);
    const impulse = context.createBuffer(2, length, context.sampleRate);

    for (let ch = 0; ch < 2; ch += 1) {
        const channel = impulse.getChannelData(ch);
        let prev = 0;

        for (let i = 0; i < length; i += 1) {
            const t = i / length;
            const env = Math.pow(1 - t, decay);
            const white = (Math.random() * 2 - 1) * env;
            prev = prev * 0.68 + white * 0.32;
            channel[i] = prev * 0.45;
        }
    }

    return impulse;
}

function ensureAudioEngine() {
    if (audioCtx) {
        return audioCtx;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
        return null;
    }

    audioCtx = new AudioContextClass();

    const warmthFilter = audioCtx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.value = 2200;
    warmthFilter.Q.value = 0.55;

    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;

    reverbNode = audioCtx.createConvolver();
    reverbNode.buffer = createHallImpulse(audioCtx);

    dryBus = audioCtx.createGain();
    dryBus.gain.value = 0.68;
    dryBus.connect(warmthFilter);

    const reverbGain = audioCtx.createGain();
    reverbGain.gain.value = 0.42;

    delayNode = audioCtx.createDelay(1.0);
    delayNode.delayTime.value = 0.42;

    delayFeedback = audioCtx.createGain();
    delayFeedback.gain.value = 0.24;

    const delayFilter = audioCtx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 1100;

    const delayMix = audioCtx.createGain();
    delayMix.gain.value = 0.22;

    delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayFilter.connect(delayMix);
    delayMix.connect(warmthFilter);

    reverbNode.connect(reverbGain);
    reverbGain.connect(warmthFilter);
    warmthFilter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    return audioCtx;
}

function playWarmNote(midi, startTime, duration, velocity, style) {
    if (!audioCtx || !masterGain) {
        return;
    }

    const freq = midiToFreq(midi);
    const noteGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";

    const oscMain = audioCtx.createOscillator();
    const oscOver = audioCtx.createOscillator();
    const overGain = audioCtx.createGain();

    if (style === "felt-piano" || style === "music-box-piano") {
        const isMelody = style === "music-box-piano";
        oscMain.type = "triangle";
        oscOver.type = "sine";
        oscMain.frequency.setValueAtTime(freq, startTime);
        oscOver.frequency.setValueAtTime(freq * 2, startTime);
        oscOver.detune.setValueAtTime((Math.random() - 0.5) * 4, startTime);
        overGain.gain.setValueAtTime(isMelody ? 0.2 : 0.14, startTime);

        filter.frequency.setValueAtTime(Math.min(isMelody ? 1850 : 1350, freq * (isMelody ? 3.9 : 3.4)), startTime);
        filter.frequency.exponentialRampToValueAtTime(Math.max(340, freq * 1.3), startTime + duration * 0.85);

        noteGain.gain.setValueAtTime(0.0001, startTime);
        noteGain.gain.linearRampToValueAtTime(velocity, startTime + (isMelody ? 0.014 : 0.025));
        noteGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, velocity * 0.34), startTime + duration * 0.45);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    } else {
        oscMain.type = "sine";
        oscOver.type = "triangle";
        oscMain.frequency.setValueAtTime(freq, startTime);
        oscOver.frequency.setValueAtTime(freq * 1.0025, startTime);
        overGain.gain.setValueAtTime(0.22, startTime);

        filter.frequency.setValueAtTime(920, startTime);
        filter.frequency.exponentialRampToValueAtTime(380, startTime + duration);

        noteGain.gain.setValueAtTime(0.0001, startTime);
        noteGain.gain.linearRampToValueAtTime(velocity * 0.85, startTime + 0.65);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    }

    oscMain.connect(filter);
    oscOver.connect(overGain);
    overGain.connect(filter);
    filter.connect(noteGain);

    noteGain.connect(dryBus);
    noteGain.connect(reverbNode);
    if (style === "rhodes-pad") {
        noteGain.connect(delayNode);
    }

    oscMain.start(startTime);
    oscOver.start(startTime);
    oscMain.stop(startTime + duration + 0.12);
    oscOver.stop(startTime + duration + 0.12);

    if (style === "music-box-piano") {
        const bellOsc = audioCtx.createOscillator();
        const bellGain = audioCtx.createGain();
        bellOsc.type = "sine";
        bellOsc.frequency.setValueAtTime(freq * 2, startTime);
        bellGain.gain.setValueAtTime(0.0001, startTime);
        bellGain.gain.linearRampToValueAtTime(velocity * 0.24, startTime + 0.012);
        bellGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(1.6, duration * 0.9));
        bellOsc.connect(bellGain);
        bellGain.connect(reverbNode);
        bellGain.connect(delayNode);
        bellOsc.start(startTime);
        bellOsc.stop(startTime + Math.min(1.7, duration));
    }
}

// 《未闻花名》ED《secret base ～君がくれたもの～》原调 F# 大调副歌编曲（每小节 8 个十六分音符步进）
const SECRET_BASE_STEP = 60 / 70 / 4; // ~0.214s (70 BPM 16th-note ballad)
const SECRET_BASE_BARS = [
    // 前奏引入 (Bars 0-1)
    { chord: [47, 54, 58, 63], notes: [[0, 70, 3], [3, 68, 2], [5, 66, 3]] },
    { chord: [49, 54, 56, 61], notes: [[0, 68, 5]] },
    // 君と夏の お- (Bar 2: BMaj7)
    { chord: [47, 54, 58, 63], notes: [[0, 70, 1], [1, 70, 1], [2, 70, 1], [3, 70, 1], [4, 70, 1], [5, 70, 2], [7, 68, 1]] },
    // -わり 将来の (Bar 3: C#7)
    { chord: [49, 56, 59, 65], notes: [[0, 68, 1], [1, 68, 4], [5, 68, 1], [6, 66, 1], [7, 66, 1]] },
    // の 夢~ (Bar 4: A#m7)
    { chord: [46, 53, 56, 61], notes: [[0, 66, 2], [2, 66, 2], [4, 66, 2], [6, 61, 5]] },
    // 大きな 希- (Bar 5: D#m7)
    { chord: [51, 54, 58, 61], notes: [[4, 61, 1], [5, 66, 1], [6, 68, 1], [7, 70, 1]] },
    // -望 忘れな- (Bar 6: BMaj7)
    { chord: [47, 54, 58, 63], notes: [[0, 70, 4], [4, 70, 1], [5, 70, 1], [6, 70, 1], [7, 73, 1]] },
    // -い 10年後の (Bar 7: C#7)
    { chord: [49, 56, 59, 65], notes: [[0, 70, 4], [4, 70, 1], [5, 70, 1], [6, 70, 1], [7, 68, 1]] },
    // 8月 また (Bar 8: A#m7)
    { chord: [46, 53, 56, 61], notes: [[0, 66, 1], [1, 68, 1], [2, 70, 2], [4, 70, 2], [6, 68, 1], [7, 70, 1]] },
    // 出会えるのを (Bar 9: D#m7)
    { chord: [51, 54, 58, 61], notes: [[0, 68, 1], [1, 66, 2], [3, 66, 1], [4, 68, 1], [5, 70, 2], [7, 68, 1]] },
    // 信じて~ (Bar 10: BMaj7)
    { chord: [47, 54, 58, 63], notes: [[0, 66, 2], [2, 68, 1], [3, 70, 2], [5, 68, 1], [6, 66, 5]] },
    // 最高の 思- (Bar 11: C#7sus4)
    { chord: [49, 54, 56, 61], notes: [[3, 61, 1], [4, 66, 1], [5, 68, 2], [7, 70, 1]] },
    // -い出を… (Bar 12: F#add9)
    { chord: [42, 49, 54, 58], notes: [[0, 68, 1], [1, 66, 2], [3, 63, 2], [5, 66, 7]] },
    // 尾奏琶音回旋 (Bar 13: F#add9 -> loop to Bar 2)
    { chord: [42, 49, 56, 58], notes: [[2, 70, 2], [4, 73, 2], [6, 78, 4]] }
];

let secretBaseBarIndex = 0;
let secretBaseNextBarTime = 0;

function scheduleSecretBaseLoop() {
    if (!isMusicPlaying || !audioCtx || musicTracks[activeTrackIndex]?.preset !== "secret-base") {
        return;
    }

    while (secretBaseNextBarTime < audioCtx.currentTime + 0.35) {
        const bar = SECRET_BASE_BARS[secretBaseBarIndex];
        const barStart = secretBaseNextBarTime;
        const barDur = 8 * SECRET_BASE_STEP;

        // 左手分解和弦伴奏
        bar.chord.forEach((midi, idx) => {
            const t = barStart + idx * SECRET_BASE_STEP * 1.5;
            const vel = idx === 0 ? 0.13 : 0.085;
            playWarmNote(midi, t, barDur * 1.15, vel, "felt-piano");
        });

        // 右手主旋律（钢琴 + 八音盒泛音）
        bar.notes.forEach(([step, midi, len]) => {
            const t = barStart + step * SECRET_BASE_STEP;
            const dur = Math.max(0.48, len * SECRET_BASE_STEP * 1.28);
            playWarmNote(midi, t, dur, 0.185, "music-box-piano");
        });

        secretBaseNextBarTime += barDur;
        secretBaseBarIndex += 1;
        if (secretBaseBarIndex >= SECRET_BASE_BARS.length) {
            secretBaseBarIndex = 2; // 循环副歌主体
        }
    }

    synthTimer = window.setTimeout(scheduleSecretBaseLoop, 120);
}

const PIANO_PROGRESSION = [
    { chord: [53, 60, 64, 67], melody: [72, 76, 74] }, // Fmaj9
    { chord: [52, 59, 64, 67], melody: [71, 74, 72] }, // Em7
    { chord: [50, 57, 60, 64], melody: [69, 72, 76] }, // Dm9
    { chord: [48, 55, 59, 62], melody: [71, 67, 72] }, // Cmaj9
    { chord: [45, 52, 57, 60], melody: [76, 74, 72] }, // Am7
    { chord: [55, 62, 64, 69], melody: [71, 69, 67] }  // G6/9
];

const RHODES_PROGRESSION = [
    { chord: [45, 55, 59, 64], accent: [72, 76] }, // Am9
    { chord: [41, 53, 57, 64], accent: [69, 72] }, // Fmaj7
    { chord: [48, 55, 59, 62], accent: [71, 74] }, // Cmaj9
    { chord: [43, 55, 59, 64], accent: [71, 67] }  // G6
];

function scheduleSynthBar(preset) {
    if (!isMusicPlaying || !audioCtx) {
        return;
    }

    if (preset === "secret-base") {
        secretBaseBarIndex = 0;
        secretBaseNextBarTime = audioCtx.currentTime + 0.08;
        scheduleSecretBaseLoop();
        return;
    }

    const now = audioCtx.currentTime + 0.06;

    if (preset === "felt-piano") {
        const bar = PIANO_PROGRESSION[synthStep % PIANO_PROGRESSION.length];
        synthStep += 1;

        bar.chord.forEach((note, idx) => {
            const offset = idx * 0.085 + Math.random() * 0.025;
            const vel = (idx === 0 ? 0.15 : 0.1) * (0.9 + Math.random() * 0.18);
            playWarmNote(note, now + offset, 4.4, vel, "felt-piano");
        });

        bar.melody.forEach((note, idx) => {
            if (idx === 1 && Math.random() < 0.25) {
                return;
            }
            const beatOffset = 1.05 + idx * 1.15 + Math.random() * 0.05;
            playWarmNote(note, now + beatOffset, 3.2, 0.085, "felt-piano");
        });

        synthTimer = window.setTimeout(() => scheduleSynthBar(preset), 4500);
    } else {
        const bar = RHODES_PROGRESSION[synthStep % RHODES_PROGRESSION.length];
        synthStep += 1;

        bar.chord.forEach((note, idx) => {
            playWarmNote(note, now + idx * 0.12, 5.4, idx === 0 ? 0.14 : 0.095, "rhodes-pad");
        });

        bar.accent.forEach((note, idx) => {
            playWarmNote(note, now + 1.45 + idx * 1.65, 3.5, 0.075, "felt-piano");
        });

        synthTimer = window.setTimeout(() => scheduleSynthBar(preset), 5200);
    }
}

function stopPlaybackSources() {
    window.clearTimeout(synthTimer);
    synthTimer = null;

    if (audioCtx && masterGain) {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
    }

    if (htmlAudio) {
        htmlAudio.pause();
    }
}

function applyMusicVolume() {
    const pct = Math.round(musicVolumeLevel * 100);

    if (musicVolume) {
        musicVolume.value = String(pct);
        musicVolume.style.setProperty("--vol-pct", `${pct}%`);
    }

    if (musicVolumeValue) {
        musicVolumeValue.textContent = `${pct}%`;
    }

    if (musicVolumeIcon) {
        musicVolumeIcon.className = pct === 0
            ? "fa-solid fa-volume-xmark"
            : pct < 50
                ? "fa-solid fa-volume-low"
                : "fa-solid fa-volume-high";
    }

    if (audioCtx && masterGain && isMusicPlaying) {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(Math.max(0.0001, musicVolumeLevel * 0.72), now, 0.08);
    }

    if (htmlAudio) {
        htmlAudio.volume = musicVolumeLevel;
    }
}

function updateMusicUI() {
    if (!musicWidget) {
        return;
    }

    const track = musicTracks[activeTrackIndex];
    const displaySub = track.srcStatus === "available" && track.localSubtitle ? track.localSubtitle : track.subtitle;
    musicWidget.classList.toggle("is-playing", isMusicPlaying);
    musicPanelTrigger.title = isMusicPlaying ? `正在播放：${track.title}` : "背景音乐";
    musicPopoverTitle.textContent = track.title;
    musicPopoverSub.textContent = `${displaySub} · ${activeTrackIndex + 1} / ${musicTracks.length}`;

    if (pausedByVideo) {
        musicStateLabel.textContent = "已避让";
        musicHint.textContent = "演示视频播放中，背景音乐已暂停";
        musicHint.classList.add("is-video-paused");
    } else if (isMusicPlaying) {
        musicStateLabel.textContent = "播放中";
        musicHint.textContent = "播放演示视频时会自动暂停";
        musicHint.classList.remove("is-video-paused");
    } else {
        musicStateLabel.textContent = "未播放";
        musicHint.textContent = "默认静音，播放演示视频时自动暂停";
        musicHint.classList.remove("is-video-paused");
    }

    musicPlayBtn.setAttribute("aria-label", isMusicPlaying ? "暂停" : "播放");

    const playIcon = musicPlayBtn?.querySelector("i");
    if (playIcon) {
        playIcon.className = isMusicPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
    }
}

async function checkLocalAudioExists(src) {
    if (window.location.protocol === "file:") {
        return new Promise((resolve) => {
            const probe = new Audio();
            const cleanup = (result) => {
                probe.onloadedmetadata = null;
                probe.onerror = null;
                resolve(result);
            };
            probe.preload = "metadata";
            probe.onloadedmetadata = () => cleanup(true);
            probe.onerror = () => cleanup(false);
            probe.src = src;
        });
    }

    try {
        const res = await window.fetch(src, { method: "HEAD" });
        return res.ok;
    } catch {
        return false;
    }
}

async function startMusic() {
    const track = musicTracks[activeTrackIndex];
    stopPlaybackSources();

    if (track.src && track.srcStatus === "unknown") {
        const exists = await checkLocalAudioExists(track.src);
        track.srcStatus = exists ? "available" : "fallback";
    }

    if (track.src && (track.srcStatus === "available" || !track.preset)) {
        if (!htmlAudio) {
            htmlAudio = new Audio();
            htmlAudio.loop = true;
        }
        if (!htmlAudio.src.endsWith(track.src)) {
            htmlAudio.src = track.src;
        }
        htmlAudio.volume = musicVolumeLevel;

        try {
            await htmlAudio.play();
            isMusicPlaying = true;
            updateMusicUI();
            return;
        } catch (error) {
            console.warn("本地音频无法播放，自动切换内置编曲：", error);
            if (track.preset) {
                track.srcStatus = "fallback";
            } else {
                isMusicPlaying = false;
                updateMusicUI();
                return;
            }
        }
    }

    const ctx = ensureAudioEngine();
    if (!ctx) {
        return;
    }

    if (ctx.state === "suspended") {
        await ctx.resume();
    }

    isMusicPlaying = true;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, musicVolumeLevel * 0.72), now + 0.55);

    scheduleSynthBar(track.preset);
    updateMusicUI();
}

function pauseMusic(fromVideo = false) {
    if (!isMusicPlaying) {
        return;
    }

    isMusicPlaying = false;
    pausedByVideo = fromVideo;
    stopPlaybackSources();
    updateMusicUI();
}

function toggleMusic() {
    pausedByVideo = false;
    if (isMusicPlaying) {
        pauseMusic(false);
    } else {
        startMusic();
    }
}

function switchMusicTrack(step) {
    pausedByVideo = false;
    activeTrackIndex = (activeTrackIndex + step + musicTracks.length) % musicTracks.length;
    synthStep = 0;
    startMusic();
}

function pauseMusicForVideo() {
    if (isMusicPlaying) {
        pauseMusic(true);
    }
}

function resumeMusicAfterVideo() {
    if (pausedByVideo) {
        pausedByVideo = false;
        startMusic();
    }
}

function setMusicPopoverOpen(open) {
    if (!musicPopover || !musicPanelTrigger) {
        return;
    }

    musicPopover.hidden = !open;
    musicPanelTrigger.setAttribute("aria-expanded", String(open));
}

function setupMusicPlayer() {
    if (!musicWidget) {
        return;
    }

    const savedVolume = Number(window.localStorage.getItem(BGM_VOLUME_KEY));
    if (Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 100) {
        musicVolumeLevel = savedVolume / 100;
    }

    applyMusicVolume();
    updateMusicUI();

    musicPlayBtn.addEventListener("click", toggleMusic);
    musicPrev.addEventListener("click", () => switchMusicTrack(-1));
    musicNext.addEventListener("click", () => switchMusicTrack(1));

    musicPanelTrigger.addEventListener("click", (event) => {
        event.stopPropagation();
        setMusicPopoverOpen(musicPopover.hidden);
    });

    musicVolume.addEventListener("input", () => {
        const value = Number(musicVolume.value);
        musicVolumeLevel = Math.min(Math.max(value, 0), 100) / 100;
        window.localStorage.setItem(BGM_VOLUME_KEY, String(Math.round(musicVolumeLevel * 100)));
        applyMusicVolume();
    });

    document.addEventListener("click", (event) => {
        if (!musicPopover.hidden && !musicWidget.contains(event.target)) {
            setMusicPopoverOpen(false);
        }
    });
}

async function loadCurrentUser() {
    try {
        const { data, error } = await supabase.auth.getUser();

        if (error || !data.user) {
            goToLogin();
            return;
        }

        const nickname = data.user.user_metadata?.nickname
            || data.user.email?.split("@")[0]
            || "user";
        const initial = nickname.charAt(0).toUpperCase();

        usernameElements.forEach((element) => {
            element.textContent = nickname;
        });

        if (!userInitial.querySelector("img")) {
            userInitial.textContent = initial;
        }

        if (!profileInitial.querySelector("img")) {
            profileInitial.textContent = initial;
        }
    } catch (error) {
        console.error(error);
        sessionMessage.textContent = "无法连接到 Supabase，请稍后重试。";
    }
}

async function signOut() {
    logoutButtons.forEach((button) => {
        button.disabled = true;
    });
    sessionMessage.textContent = "正在退出登录...";

    try {
        const { error } = await supabase.auth.signOut();

        if (error) {
            throw error;
        }

        goToLogin();
    } catch (error) {
        console.error(error);
        sessionMessage.textContent = "退出失败，请重试。";
        logoutButtons.forEach((button) => {
            button.disabled = false;
        });
    }
}

logoutButtons.forEach((button) => {
    button.addEventListener("click", signOut);
});

supabase.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
        goToLogin();
    }
});

setGreeting();
setupTimeline();
setupHeroBanner();
setupMusicPlayer();
const requestedSection = window.location.hash.slice(1) || "home";
const initialSection = document.getElementById(requestedSection)?.classList.contains("portfolio-section")
    ? requestedSection
    : "home";
showSection(initialSection, false);
loadCurrentUser();
