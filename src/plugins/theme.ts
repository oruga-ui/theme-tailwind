import type { OrugaConfig } from "@oruga-ui/oruga-next";
import { isTrueish } from "@oruga-ui/oruga-next";

const tailwindConfig: OrugaConfig = {
    override: true,
    button: {
        rootClass: (): string => {
            const classes = [
                "button",
                "inline-flex",
                "items-center",
                "justify-center",
                "relative",
                "cursor-pointer",
                "text-gray-500",
                "dark:text-gray-300",
                "border",
                "border-gray-200",
                "dark:border-gray-600",
                "rounded-lg",
                "shadow-xs",
                "hover:bg-gray-200",
                "dark:hover:bg-gray-600",
                "focus:outline-offset-2",
                "focus:outline-2",
                "focus:outline-gray-500",
                "h-11",
            ];
            return classes.join(" ");
        },
        sizeClass: (size: string): string => {
            if (size == "small") return "is-small !h-2";
            else if (size == "medium") return "is-medium !h-12";
            else if (size == "large") return "is-large !h-16";
            return "";
        },
        variantClass: "is-",
        roundedClass: "!rounded-3xl",
        expandedClass: "w-full",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        loadingClass:
            "is-loading shadow-none pointer-events-none !text-transparent",
        outlinedClass: (variant: string): string => {
            if (!variant) return "is-outlined";
            return `is-${variant} is-outlined`;
        },
        invertedClass: (variant: string): string => {
            if (!variant) return "is-inverted";
            return `is-${variant} is-inverted`;
        },
    },
    autocomplete: {
        rootClass: `autocomplete`,
        itemEmptyClass: `text-gray-400 italic text-sm`,
        itemGroupClass: `text-xs font-bold text-gray-300 uppercase tracking-wider bg-gray-50`,
    },

    breadcrumb: {
        rootClass:
            "breadcrumb-wrapper font-medium dark:text-gray-300 text-gray-700",
        listClass: "breadcrumb flex",
        variantClass: "is-",
        sizeClass: (size: string): string => {
            if (size == "small") return "text-sm";
            else if (size == "medium") return "text-base";
            else if (size == "large") return "text-xl";
            return "text-sm";
        },
        positionClass: (position: string): string => {
            if (position == "left") return "[&_.breadcrumb]:justify-start";
            if (position == "centered") return "[&_.breadcrumb]:justify-center";
            if (position == "right") return "[&_.breadcrumb]:justify-end";
            return "[&_.breadcrumb]:justify-start";
        },
        itemClass: "breadcrumb-item cursor-pointer [&_.icon]:mx-1.5",
        activeClass: "is-active text-blue-500",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
    },
    carousel: {
        rootClass: "carousel relative overflow-hidden w-full",
        overlayClass:
            "is-overlay flex flex-col items-center justify-center fixed",
        wrapperClass: "carousel-scene w-full relative",
        itemsClass: "carousel-items flex",
        itemsDraggingClass: "is-dragging",
        iconClass: (): string => {
            const classes = [
                "carousel-arrow",
                "transition",
                "duration-200",
                "ease-in-out",
                "bg-white/50",
                "text-white",
                "border",
                "border-white/50",
                "rounded-full",
                "w-[30px]",
                "h-[30px]",
                "hover:opacity-100",
            ];
            return classes.join(" ");
        },
        iconPrevClass: "has-icons-left",
        iconNextClass: "has-icons-right",
        indicatorsClass:
            "carousel-indicator p-2 w-full flex items-center justify-center bg-gray-300",
        indicatorClass: "indicator-item [&_img]:cursor-default",
        indicatorsInsideClass: "is-inside absolute bg-transparent",
        indicatorsPositionClass: (_: string, props): string => {
            if (props.indicatorPosition == "top") return "top-0";
            return "bottom-0";
        },
        indicatorItemClass: (): string => {
            const classes = [
                "indicator-style",
                "block",
                "outline-none",
                "transition",
                "duration-200",
                "ease-in-out",
                "border",
                "border-white",
                "hover:bg-white",
            ];
            return classes.join(" ");
        },
        indicatorItemActiveClass: "is-active bg-white",
        indicatorItemStyleClass: "is-",
        itemClass:
            "carousel-item flex-shrink-0 w-full border-b-2 border-transparent",
        itemActiveClass: "is-active",
    },
    checkbox: {
        rootClass:
            "checkbox flex items-center align-top inline-flex [&_.check]:w-5 [&_.check]:h-5",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        inputClass: (): string => {
            const classes = [
                "check ",
                "rounded ",
                "outline-none",
                "text-inherit",
                "flex-shrink-0",
                "border-2",
                "border-gray-500",
                "bg-transparent",
                "transition-colors",
                "duration-150",
                "ease-in",
                "focus:ring-2",
                "focus:ring-brand-soft",
                "appearance-none ",
                "[-webkit-appearance:none]",
                "[-moz-appearance:none]",
            ];
            return classes.join(" ");
        },
        labelClass: (): string => {
            const classes = [
                "control-label",
                "select-none",
                "font-medium",
                "text-heading",
                "text-gray-700",
                "dark:text-gray-300",
                "ml-2",
                "mr-4",
            ];
            return classes.join(" ");
        },
        variantClass: "is-",
        sizeClass: (_: string, props): string => {
            if (props.size == "small")
                return "is-small [&_.check]:!w-3 [&_.check]:!h-3 [&_.control-label]:text-xs";
            if (props.size == "medium")
                return "is-medium [&_.check]:!w-4 [&_.check]:!h-4 [&_.control-label]:text-sm";
            return "is-large [&_.check]:!w-6 [&_.check]:!h-6 [&_.control-label]:text-xl";
        },
    },
    collapse: {
        rootClass: "collapse-component rounded-lg my-4",
        triggerClass:
            "collapse-component-trigger cursor-pointer inline-block w-full",
        contentClass: "collapse-component-content [display:inherit]",
    },
    datepicker: {
        rootClass: "datepicker",
        triggerClass: "datepicker-trigger",
        contentClass: (): string => {
            const classes = [
                "datepicker-overlay",
                "dark:bg-gray-800",
                "w-[400px]",
                "p-4",
                "rounded-lg",
                "shadow-xs",
                "border",
                "border-gray-200",
                "dark:border-gray-600",
            ];
            return classes.join(" ");
        },
        contentBackdropClass:
            "has-backdrop backdrop:bg-black/80 backdrop:backdrop-blur-sm",
        headerClass: (): string => {
            const classes = [
                "datepicker-header",
                "flex",
                "justify-center",
                "pb-4",
                "border-b",
                "border-gray-200",
                "dark:border-gray-600",
            ];
            return classes.join(" ");
        },
        footerClass:
            "datepicker-footer pt-4 border-t border-gray-200 dark:border-gray-600",
        tableClass: "datepicker-table py-4",
        tableHeadClass: "datepicker-header",
        tableHeadCellClass: (): string => {
            const classes = [
                "datepicker-cell",
                "relative",
                "hover:bg-gray-100",
                "rounded",
                "text-gray-700",
                "dark:text-gray-300",
                "hover:dark:text-gray-600",
            ];
            return classes.join(" ");
        },
        prevButtonClass: "pagination-previous",
        nextButtonClass: "pagination-next",
        listsClass: "pagination-list flex [&_.select-component]:mr-2",
        tableBodyClass: (_: string, props) => {
            const classes = ["datepicker-body"];
            if (props.events) classes.push(`has-events`);
            return classes.join(" ");
        },
        tableRowClass: "datepicker-row",
        tableCellClass: (): string => {
            const classes = [
                "datepicker-cell",
                "relative",
                "hover:bg-gray-100",
                "rounded",
                "text-gray-700",
                "dark:text-gray-300",
                "hover:dark:text-gray-600",
            ];
            return classes.join(" ");
        },
        tableCellSelectableClass: "is-selectable",
        tableCellUnselectableClass:
            "is-unselectable opacity-50 cursor-not-allowed",
        tableCellTodayClass:
            "is-today bg-blue-100 text-blue-500 dark:text-gray-400",
        tableCellSelectedClass: "is-selected bg-blue-700 text-white",
        tableCellWithinHoveredClass:
            "is-within-hovered bg-gray-100 dark:bg-gray-600 rounded-none",
        tableCellFirstHoveredClass:
            "is-first-hovered bg-gray-100 dark:bg-gray-600 rounded-r-none",
        tableCellLastHoveredClass:
            "is-last-hovered bg-gray-100 dark:bg-gray-600 rounded-l-none",
        tableCellFirstSelectedClass: "is-first-selected rounded-r-none",
        tableCellLastSelectedClass: "is-last-selected rounded-l-none",
        tableCellWithinSelectedClass: "is-within-selected rounded-none",
        tableCellInvisibleClass: "",
        tableCellNearbyClass: "is-nearby",
        tableCellEventsClass: "has-event",
        tableEventIndicatorClass: (type: string): string => {
            if (type == "dots") return "is-dots rounded-lg w-1.5 h-1.5 mx-0.5";
            return "is-bars w-2 h-1";
        },
        tableEventVariantClass: "is-",
        tableEventsClass:
            "events absolute buttom-0.5 left-0 flex justify-center w-full",
        tableEventClass: "event",
        monthCellClass: (): string => {
            const classes = [
                "datepicker-cell",
                "relative",
                "hover:bg-gray-100",
                "rounded",
                "text-gray-700",
                "dark:text-gray-300",
                "hover:dark:text-gray-600",
            ];
            return classes.join(" ");
        },
        monthCellFirstHoveredClass:
            "is-first-hovered bg-gray-100 dark:bg-gray-600 rounded-r-none",
        monthCellFirstSelectedClass: "is-first-selected rounded-r-none",
        monthCellLastHoveredClass:
            "is-last-hovered bg-gray-100 dark:bg-gray-600 rounded-l-none",
        monthCellLastSelectedClass: "is-last-selected rounded-l-none",
        monthCellSelectableClass: "is-selectable",
        monthCellSelectedClass: "is-selected bg-blue-700 text-white ",
        monthCellTodayClass: "is-today bg-blue-100 text-blue-500",
        monthCellUnselectableClass:
            "is-unselectable opacity-50 cursor-not-allowed",
        monthCellWithinHoveredClass:
            "is-within-hovered bg-gray-100 dark:bg-gray-600 rounded-none",
        monthCellWithinSelectedClass: "is-within-selected rounded-none",
        monthClass: "datepicker-table",
        monthTableClass: "datepicker-months",
    },
    datetimepicker: {
        datepickerWrapperClass: "datepicker-wrapper",
        timepickerWrapperClass: (): string => {
            const classes = [
                "timepicker-wrapper",
                "[&_.dropdown]:w-full",
                "[&_.dropdown-menu]:!shadow-sm",
                "[&_.dropdown-menu]:!w-full",
            ];
            return classes.join(" ");
        },
    },
    dialog: {
        rootClass: [
            "dialog",
            "modal",
            "absolute",
            "bg-white",
            "dark:bg-gray-800",
            "top-[50%]",
            "left-[50%]",
            "-translate-x-1/2",
            "-translate-y-1/2",
            "rounded-lg",
            "border-gray-200",
            "shadow-sm",
            "backdrop:bg-black/80",
            "backdrop:backdrop-blur-sm",
        ].join(" "),
        activeClass: "is-active",
        mobileClass: undefined,
        teleportClass: "is-teleported",
        fullscreenClass: "is-full-screen",
        contentClass: "modal-content h-full flex flex-col rounded-lg",
        contentPositionClass: (position: string) => {
            if (position === "left") return "[&_.modal-card-body]:text-left";
            else if (position === "center")
                return "[&_.modal-card-body]:text-center";
            else if (position === "right")
                return "[&_.modal-card-body]:text-right";
        },
        headerClass:
            "modal-card-head p-4 border-b border-gray-200 dark:border-gray-600",
        titleClass:
            "modal-card-title text-xl font-bold text-gray-700 dark:text-gray-300",
        closeClass:
            "modal-close is-large absolute top-4 right-4 cursor-pointer",
        closeIconSize: "medium",
        subtitleClass:
            "modal-card-subtitle text-sm text-gray-500 dark:text-gray-400",
        bodyClass:
            "modal-card-body flex-1 overflow-y-auto p-4 text-gray-700 dark:text-gray-300",
        figureClass: "image",
        footerClass:
            "modal-card-foot flex p-4 border-t border-gray-200 dark:border-gray-600",
        footerPositionClass: (position: string) => {
            if (position === "left") return "justify-start";
            if (position === "center") return "justify-center";
            if (position === "right") return "justify-end ";
        },
        scrollClipClass: "is-clipped overflow-auto",
    },
    dropdown: {
        rootClass: "dropdown relative btn-group inline-block align-middle",
        activeClass: "show",
        triggerClass: "dropdown-trigger",
        disabledClass: "is-disabled opacity-50 cursor-not-allowed",
        expandedClass: "w-full [&_.dropdown-menu]:w-full",
        contentBackdropClass: "dropdown-backdrop",
        menuClass: (): string => {
            const classes = [
                "dropdown-menu",
                "absolute",
                "z-10",
                "bg-white",
                "dark:bg-gray-800",
                "divide-y",
                "divide-gray-100",
                "dark:divide-gray-800",
                "rounded-lg",
                "shadow-lg",
                "min-w-48",
                "p-2",
                "text-gray-600",
                "dark:text-gray-300",
                "border border-gray-100",
                "dark:border-gray-800",
            ];
            return classes.join(" ");
        },
        itemTag: "a",
        itemClass: (): string => {
            const classes = [
                "dropdown-item",
                "rounded-lg",
                "block",
                "px-4",
                "py-2",
                "font-medium",
                "hover:bg-gray-100",
                "dark:hover:text-gray-600",
                "cursor-pointer",
                "flex items-center",
            ];
            return classes.join(" ");
        },
        itemSelectedClass: "is-active text-white",
        itemFocusedClass: "is-focused bg-gray-100",
        itemDisabledClass: "is-disabled opacity-50 cursor-not-allowed",
        contentModalClass:
            "is-mobile-modal backdrop:bg-black/80 backdrop:backdrop-blur-sm",
        teleportClass: "teleported",
    },
    field: {
        rootClass: "field",
        labelClass: "field-label block text-gray-500 mb-2",
        labelSizeClass: "is-",
        messageClass: "help block text-xs my-2",
        messageVariantClass: "is-",
        bodyClass: "field-body",
        addonsClass: "has-addons flex justify-start",
        groupedClass: (): string => {
            const classes = [
                "is-grouped",
                "flex",
                "gap-3",
                "justify-start",
                "[&_input]:m-0",
                "[&_select]:m-0",
                "[&_button]:m-0",
            ];
            return classes.join(" ");
        },
        nowrapClass: "flex-nowrap",
        horizontalClass: "is-horizontal flex",
        horizontalLabelClass:
            "field-label flex-grow-1 flex-shrink-0 basis-0 mr-6 text-right",
        horizontalBodyClass: "field-body basis-0 flex-grow-5",
    },
    icon: {
        rootClass: "icon inline-flex justify-center items-center px-1",
        variantClass: "text-",
        sizeClass: (position: string): string => {
            if (position == "small") return "text-sm";
            else if (position == "medium") return "text-base";
            else if (position == "large") return "text-lg";
            return "";
        },
        clickableClass: "clickable cursor-pointer pointer-events-auto",
        spinClass: "animate-spin",
    },
    input: {
        rootClass: (_: string, props): string => {
            const classes = [
                "input-component",
                "inline-block",
                "relative",
                "[&_.icon]:text-gray-500",
                "dark:[&_.icon]:text-gray-400",
            ];
            if (isTrueish(props.icon)) classes.push("has-icons-left");
            return classes.join(" ");
        },
        inputClass: (_: string, props): string => {
            const classes = [
                "input",
                "rounded-lg",
                "shadow-xs",
                "focus:ring-2",
                "w-full",
                "bg-gray-50",
                "dark:bg-gray-700",
                "text-gray-700",
                "dark:text-gray-300",
                "border border-gray-200",
                "dark:border-gray-600",
                "h-11",
            ];

            if (props.icon) classes.push("icon-left");
            if (props.iconRight) classes.push("icon-right");
            return classes.join(" ");
        },
        sizeClass: (_: string, props): string => {
            if (props.size == "small") return "input-small [&_.input]:!h-2";
            else if (props.size == "medium")
                return "input-medium [&_.input]:!h-12";
            else if (props.size == "large")
                return "input-large [&_.input]:!h-16";
            return "input-medium";
        },
        variantClass: "border-",
        expandedClass: "w-full",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        roundedClass: "!rounded-3xl",
        iconLeftClass: "icon-left",
        iconRightClass: "icon-right",
        hasIconRightClass: "has-icons-right",
        counterClass: "help counter",
    },
    listbox: {
        rootClass: (): string => {
            const classes = [
                "listbox",
                "panel",
                "z-10",
                "bg-white",
                "dark:bg-gray-800",
                "rounded-lg",
                "shadow-sm",
                "min-w-48",
                "p-2",
                "text-gray-600",
                "dark:text-gray-300",
                "border border-gray-100",
                "dark:border-gray-800",
                "overflow-auto",
            ];
            return classes.join(" ");
        },
        selectableClass: "selectable",
        multipleClass: "multiple",
        disabledClass: "is-disabled",
        listClass:
            "panel-list divide-y divide-gray-100 dark:divide-gray-600 overflow-auto",
        itemClass: (): string => {
            const classes = [
                "list-item",
                "panel-block",
                "rounded-lg",
                "block",
                "px-4",
                "py-2",
                "font-medium",
                "hover:bg-gray-100",
                "cursor-pointer",
            ];
            return classes.join(" ");
        },
        itemDisabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        itemFocusedClass: "is-focused dark:text-gray-600",
        itemSelectedClass: "is-active",
        filterClass: (): string => {
            const classes = [
                "list-item",
                "panel-block",
                "px-4",
                "py-2",
                "border-b",
                "border-gray-200",
                "dark:border-gray-600",
            ];
            return classes.join(" ");
        },
        emptyClass: "list-item panel-block is-disabled",
        headerClass: (): string => {
            const classes = [
                "list-item",
                "panel-block",
                "px-4",
                "py-2",
                "text-gray-500",
                "dark:text-gray-400",
                "border-b",
                "border-gray-200",
                "dark:border-gray-600",
            ];
            return classes.join(" ");
        },
        footerClass: (): string => {
            const classes = [
                "list-item",
                "panel-block",
                "px-4",
                "py-2",
                "text-gray-500",
                "dark:text-gray-400",
                "border-t",
                "border-gray-200",
                "dark:border-gray-600",
            ];
            return classes.join(" ");
        },
    },
    loading: {
        rootClass: (): string => {
            const classes = [
                "loading",
                "flex",
                "justify-center",
                "items-center",
                "absolute",
                "top-0",
                "right-0",
                "bottom-0",
                "left-0",
                "overflow-hidden",
                "[&_.loading-overlay]:z-40",
                "[&_span]:z-50",
                "text-gray-700 dark:text-gray-300",
            ];
            return classes.join(" ");
        },
        fullPageClass: "is-full-page fixed",
        overlayClass: (): string => {
            const classes = [
                "loading-overlay",
                "absolute",
                "top-0",
                "right-0",
                "bottom-0",
                "left-0",
                "bg-white/10",
                "dark:bg-gray-800/10",
                "backdrop-blur-sm",
            ];
            return classes.join(" ");
        },
        iconClass: "icon",
        scrollClipClass: "is-clipped",
    },
    // menu: {
    //     rootClass: (): string => {
    //         const classes = [
    //             "menu",
    //             "text-sm",
    //             "font-medium",
    //             "text-heading",
    //             "[&_button]:text-left",
    //             "[&_button]:w-full",
    //             "[&_button]:rounded",
    //             "[&_button]:p-4",
    //         ];
    //         return classes.join(" ");
    //     },
    //     listClass: "menu-list",
    //     itemButtonClass: (): string => {
    //         const classes = [
    //             "menu-item",
    //             "text-left",
    //             "text-gray-700",
    //             "dark:text-gray-300",
    //             "w-full",
    //             "rounded",
    //             "[&_.icon]:mr-2",
    //             "[&_.icon]:ml-1",
    //         ];
    //         return classes.join(" ");
    //     },
    //     itemButtonActiveClass: "active bg-blue-700 text-white",
    //     itemButtonDisabledClass:
    //         "disabled pointer-events-none cursor-not-allowed opacity-50",
    //     itemSubmenuClass:
    //         "submenu ml-5 pl-1 border-l border-gray-200 dark:border-gray-600",
    // },
    // modal: {
    //     rootClass: (): string => {
    //         const classes = [
    //             "modal",
    //             "flex",
    //             "flex-col",
    //             "justify-center",
    //             "items-center",
    //             "w-full",
    //             "h-full",
    //             "relative",
    //             "top-0",
    //             "left-0",
    //         ];
    //         return classes.join(" ");
    //     },
    //     activeClass: "is-active",
    //     overlayClass:
    //         "modal-background w-full h-full bg-black/80 dark:bg-black/80 backdrop-blur-sm",
    //     contentClass: (): string => {
    //         const classes = [
    //             "modal-content",
    //             "bg-white",
    //             "dark:bg-gray-800",
    //             "w-auto",
    //             "absolute",
    //             "top-[50%]",
    //             "left-[50%]",
    //             "-translate-x-1/2",
    //             "-translate-y-1/2",
    //             "border",
    //             "border-gray-200",
    //             "dark:border-gray-600",
    //             "rounded-lg",
    //             "shadow-sm",
    //         ];
    //         return classes.join(" ");
    //     },
    //     closeClass:
    //         "modal-close is-large absolute top-4 right-4 cursor-pointer z-50 ",
    //     fullScreenClass: "is-full-screen",
    //     scrollClipClass: "is-clipped overflow-auto",
    // },
    notification: {
        rootClass: (): string => {
            const classes = [
                "notification",
                "alert",
                "relative",
                "flex",
                "items-center",
                "px-4",
                "py-4",
                "my-4",
                "rounded-lg",
                "space-x-2",
                "duration-100",
                "ease-in",
            ];
            return classes.join(" ");
        },
        variantClass: "is-",
        contentClass: (): string => {
            const classes = [
                "notification-wrapper",
                "flex",
                "items-center",
                "w-full",
                "text-left",
                "[&_icon]:h-full",
                "[&_icon]:mr-2",
            ];
            return classes.join(" ");
        },
        bodyClass: "notification-content w-full",
        positionClass: "position-",
        iconClass: "media mr-3 ",
        closeClass: "close",
        noticeClass: (): string => {
            const classes = [
                "notifications",
                "fixed",
                "top-0",
                "right-0",
                "bottom-0",
                "left-0",
                "overflow-hidden",
                "flex",
                "items-center",
                "pointer-events-none",
                "p-8",
                "z-40",
            ];
            return classes.join(" ");
        },
        noticePositionClass: "position-",
    },
    pagination: {
        rootClass: (_: string, props): string => {
            const classes = [
                "pagination",
                "text-gray-400",
                "text-center",
                "flex",
                "justify-between",
                "items-center",
                "mb-4",
            ];
            if (props.rounded) classes.push("rounded");
            return classes.join(" ");
        },
        sizeClass: "is-",
        simpleClass: "is-simple",
        positionClass: (_: string, props): string => {
            if (props.position == "right")
                return "[&_.pagination-list]:justify-end";
            if (props.position == "centered")
                return "[&_.pagination-list]:justify-center";
            return "[&_.pagination-list]:justify-start";
        },
        listClass: (): string => {
            const classes = [
                "pagination-list",
                "text-center",
                "flex",
                "justify-start",
                "items-center",
                "flex-wrap",
                "grow",
                "shrink",
                "list-none",
                "m-0",
                "p-0",
            ];
            return classes.join(" ");
        },
        mobileClass: "is-mobile flex-wrap",
        buttonClass: "pagination-link mr-2",
        buttonCurrentClass: "is-current pointer-events-none cursor-not-allowed",
        buttonDisabledClass:
            "disabled pointer-events-none cursor-not-allowed opacity-5",
        buttonNextClass: "pagination-next",
        buttonPrevClass: "pagination-previous",
        infoClass: "info",
    },
    popover: {
        rootClass: "popover",
        contentClass: (): string => {
            const classes = [
                "popover-content",
                "absolute",
                "z-50",
                "bg-white",
                "dark:bg-gray-800",
                "border",
                "border-gray-200",
                "dark:border-gray-600",
                "rounded-lg",
                "shadow-sm",
                "py-4",
                "px-8",
                "w-auto",
            ];
            return classes.join(" ");
        },
        contentModalClass:
            "popover-modal top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 fixed",
        contentBackdropClass:
            "popover-backdrop backdrop:bg-black/30 backdrop:backdrop-blur-sm",
        headerClass:
            "popover-header font-bold text-gray-700 dark:text-gray-300 mb-2 text-lg",
        bodyClass: "popover-body dark:text-gray-300 text-gray-700",
        closeClass: (): string => {
            const classes = [
                "btn-close",
                "absolute",
                "top-2",
                "right-2",
                "cursor-pointer",
                "text-gray-500",
                "dark:text-gray-400",
                "hover:text-gray-700",
                "dark:hover:text-gray-300",
                "transition-colors",
                "duration-200",
                "ease-in-out",
            ];
            return classes.join(" ");
        },
        scrollClipClass: "is-clipped overflow-auto",
    },
    radio: {
        rootClass: "radio flex justify-start items-center relative inline-flex",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        inputClass: (): string => {
            const classes = [
                "check",
                "rounded-full",
                "outline-none",
                "text-inherit",
                "flex-shrink-0",
                "border-2",
                "border-gray-700",
                "focus:ring-2",
                "focus:ring-brand-soft",
                "appearance-none",
                "[-webkit-appearance:none]",
                "[-moz-appearance:none]",
            ];
            return classes.join(" ");
        },
        labelClass: (): string => {
            const classes = [
                "control-label",
                "select-none",
                "font-medium",
                "text-heading",
                "text-gray-700",
                "dark:text-gray-300",
                "ml-2",
                "mr-4",
            ];
            return classes.join(" ");
        },
        variantClass: "is-",
        sizeClass: (_: string, props): string => {
            if (props.size == "small")
                return "is-small [&_.control-label]:text-xs";
            if (props.size == "medium")
                return "is-medium [&_.control-label]:text-sm";
            return "is-large [&_.control-label]:text-xl";
        },
    },
    select: {
        rootClass: (_: string, props): string => {
            const classes = [
                "select-component",
                "control",
                "relative",
                "inline-block",
            ];
            if (isTrueish(props.icon)) classes.push("has-icons-left");
            if (isTrueish(props.iconRight)) classes.push("has-icons-right");
            return classes.join(" ");
        },
        selectClass: (_: string, props): string => {
            const classes = [
                "select",
                "rounded-lg",
                "shadow-xs",
                "focus:ring-2",
                "w-full",
                "!bg-gray-50",
                "dark:!bg-gray-700",
                "border border-gray-200",
                "dark:border-gray-600",
                "text-gray-700",
                "dark:text-gray-300",
                "appearance-none",
                "[-webkit-appearance:none]",
                "[-moz-appearance:none]",
            ];
            // if (isTrueish(props.size)) classes.push(`input-${props.size}`);
            if (isTrueish(props.rounded)) classes.push("!rounded-3xl");
            if (isTrueish(props.multiple)) classes.push("is-multiple");
            if (isTrueish(props.disabled))
                classes.push(
                    "is-disabled pointer-events-none cursor-not-allowed opacity-50",
                );
            return classes.join(" ");
        },
        sizeClass: (_: string, props): string => {
            if (props.size == "small") return "input-small [&_.select]:!h-2";
            else if (props.size == "medium")
                return "input-medium [&_.select]:!h-12";
            else if (props.size == "large")
                return "input-large [&_.select]:!h-16";
            return "input-medium";
        },
        variantClass: "border-",
        expandedClass: "w-full",
        iconLeftClass: "icon-left",
        iconRightClass: "icon-right",
        placeholderClass: "is-empty",
        iconRightSpaceClass: "has-icons-right appearance-none",
        iconLeftSpaceClass: "has-icons-left",
        arrowedClass: "has-arrow",
    },
    sidebar: {
        rootClass: "sidebar absolute",
        overlayClass: (): string => {
            const classes = [
                "sidebar-background",
                "relative",
                "top-0",
                "left-0",
                "w-full",
                "h-full",
                "z-40",
                "bg-black/80",
                "dark:bg-black/80",
                "backdrop-blur-sm",
            ];
            return classes.join(" ");
        },
        contentClass: (): string => {
            const classes = [
                "sidebar-content",
                "shadow-sm",
                "bg-white",
                "dark:bg-gray-800",
                "text-gray-700",
                "dark:text-gray-300",
                "!w-auto",
                "!h-auto",
                "z-41",
            ];
            return classes.join(" ");
        },
        activeClass: "is-active",
        positionClass: (_: string, props): string => {
            if (props.position == "top") return "w-full top-0 right-0 left-0";
            if (props.position == "right")
                return "h-full top-0 right-0 bottom-0";
            if (props.position == "bottom")
                return "w-full right-0 left-0 bottom-0";
            return "h-full top-0 left-0 bottom-0";
        },
        fullheightClass: "!h-full",
        fullwidthClass: "!w-full",
        inlineClass: "is-inline",
        mobileClass: "is-",
        scrollClipClass: "is-clipped",
    },
    skeleton: {
        rootClass: "skeleton flex",
        itemClass:
            "skeleton-item bg-gray-200 dark:bg-gray-600 rounded w-full h-4",
        roundedClass: "rounded-full",
        animatedClass: "animate-pulse",
        sizeClass: (position: string): string => {
            if (position == "small") return "h-4";
            else if (position == "medium") return "h-6";
            else if (position == "large") return "h-8";
            return "";
        },
        positionClass: (position: string): string => {
            if (position == "left") return "justify-start";
            else if (position == "centered") return "justify-center";
            else if (position == "right") return "justify-end";
            return "";
        },
    },
    slider: {
        rootClass: "slider",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        trackClass:
            "slider-track relative bg-gray-100 dark:bg-gray-600 h-2 w-full rounded",
        fillClass: "slider-fill absolute rounded",
        thumbWrapperClass: (): string => {
            const classes = [
                "slider-thumb-wrapper",
                "inline-flex",
                "flex-col",
                "items-center",
                "absolute",
                "top-1/2",
                "cursor-grab",
                "transform",
                "-translate-x-1/2",
                "-translate-y-1/2",
            ];
            return classes.join(" ");
        },
        thumbWrapperDraggingClass:
            "is-dragging [&_.slider-thumb]:cursor-grabbing",
        thumbRoundedClass: "rounded-full",
        fillVariantClass: "is-",
        sizeClass: (position: string): string => {
            if (position == "small")
                return "[&_.slider-track]:h-1.5 [&_.slider-thumb]:w-4 [&_.slider-thumb]:h-4";
            else if (position == "medium")
                return "[&_.slider-track]:h-2.5 [&_.slider-thumb]:w-5 [&_.slider-thumb]:h-5";
            else if (position == "large")
                return "[&_.slider-track]:h-5 [&_.slider-thumb]:w-7.5 [&_.slider-thumb]:h-7.5";
            return "default";
        },
        thumbClass:
            "slider-thumb bg-white cursor-grab w-5 h-5 border border-gray-200 rounded",
        tickLabelClass: (): string => {
            const classes = [
                "slider-tick-label",
                "absolute",
                "top-1/2",
                "left-1/2",
                "pt-2",
                "transform",
                "-translate-x-1/2",
                "text-gray-700",
                "dark:text-gray-300",
            ];
            return classes.join(" ");
        },
        tickHiddenClass: "is-tick-hidden",
        tickClass: (): string => {
            const classes = [
                "slider-tick",
                "bg-gray-200",
                "absolute",
                "top-0",
                "w-0.5",
                "transform",
                "-translate-x-1/2",
                "rounded-full",
            ];
            return classes.join(" ");
        },
    },
    steps: {
        rootClass: "steps-wrapper",
        listClass: "steps flex flex-wrap font-medium",
        verticalClass: (): string => {
            const classes = [
                "is-vertical",
                "flex",
                "flex-wrap",
                "[&_.steps]:flex-col",
                "[&_.step-content]:grow",
                "[&_.step-navigation]:basis-full",
            ];
            return classes.join(" ");
        },
        animatedClass: "is-animated",
        positionClass: (position: string): string => {
            if (position == "left") return "is-left";
            else if (position == "right") return "is-right flex-row-reverse";
            return "is-left";
        },
        sizeClass: (size: string): string => {
            if (size == "small")
                return "[&_.step-marker]:w-8 [&_.step-marker]:h-8 [&_.step-title]:text-sm";
            else if (size == "medium")
                return "[&_.step-marker]:w-12 [&_.step-marker]:h-12 [&_.step-title]:text-base";
            else if (size == "large")
                return "[&_.step-marker]:w-15 [&_.step-marker]:h-15 [&_.step-title]:text-lg";
            return "";
        },
        stepClass:
            "step relative flex-1 flex items-center text-gray-700 dark:text-gray-300",
        stepVariantClass: "is-",
        stepActiveClass: "is-active",
        stepPreviousClass: "is-previous",
        stepNextClass: "is-next",
        stepLabelClass: "step-title mt-[4px]",
        stepPositionClass: (position: string): string => {
            if (position == "left") return "flex-row-reverse";
            else if (position == "right") return "";
            else if (position == "bottom") return "flex-col";
            return "";
        },
        stepClickableClass: "is-clickable cursor-pointer",
        markerClass: (): string => {
            const classes = [
                "step-marker",
                "m-2",
                "flex",
                "justify-center",
                "items-center",
                "w-10",
                "h-10",
                "rounded-4xl",
                "bg-gray-200",
                "dark:bg-gray-600",
                "text-gray-700",
                "dark:text-gray-300",
                "before:content-['']",
                "before:dark:bg-gray-600",
            ];
            return classes.join(" ");
        },
        contentClass: "step-content p-4",
        transitioningClass: "is-transitioning",
        stepPanelClass: "step-item",
        navigationClass: "step-navigation",
    },
    switch: {
        rootClass: "switch flex items-center align-top inline-flex",
        inputClass: (): string => {
            const classes = [
                "check",
                "flex",
                "items-center",
                "flex-shrink-0",
                "cursor-pointer",
                "h-auto",
                "bg-gray-200",
                "dark:bg-gray-600",
                "text-inherit",
                "rounded-md",
                "[.check]:before:rounded-md",
                "focus:ring-2",
                "focus:ring-brand-soft",
                "appearance-none",
                "[-webkit-appearance:none]",
                "[-moz-appearance:none]",
            ];
            return classes.join(" ");
        },
        positionClass: (position: string): string => {
            if (position == "left") return "flex-row-reverse";
            else if (position == "right") return "";
            return "";
        },
        roundedClass: "[&_.check]:rounded-full [&_.check:before]:rounded-full",
        labelClass: (): string => {
            const classes = [
                "control-label",
                "select-none",
                "text-sm",
                "font-medium",
                "text-gray-700",
                "dark:text-gray-300",
                "ml-2",
                "mr-4",
            ];
            return classes.join(" ");
        },
        sizeClass: "is-",
        variantClass: "is-",
        passiveVariantClass: "is-",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
    },
    table: {
        rootClass: "table-wrapper",
        wrapperClass:
            "table-inner v relative bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300",
        tableClass: (): string => {
            const classes = [
                "table",
                "min-w-full",
                "divide-y",
                "divide-gray-200",
                "[&_th]:text-left",
                "[&_tr]:border-t",
                "[&_tr]:border-gray-200",
                "[&_tr]:dark:border-gray-600",
                "[&_td]:px-3",
                "[&_td]:py-2",
                "[&_th]:px-3",
                "[&_th]:py-2",
            ];
            return classes.join(" ");
        },
        borderedClass: "border border-gray-200 dark:border-gray-600",
        stripedClass:
            "[&>tbody>tr:nth-child(even)]:bg-gray-50 dark:[&>tbody>tr:nth-child(even)]:bg-gray-700",
        narrowedClass: "is-narrowed",
        hoverableClass:
            "[&>tbody>tr:hover]:bg-gray-100 dark:[&>tbody>tr:hover]:bg-gray-600",
        emptyClass: "text-center py-8 text-gray-500 dark:text-gray-400",
        footerClass: "footer bg-gray-50 dark:bg-gray-700 py-3 border-t",
        paginationWrapperClass: "py-3 text-gray-700 dark:text-gray-300",
        scrollableClass: "overflow-scroll",
        stickyHeaderClass:
            "[&_thead]:sticky-header [&_thead]:sticky [&_thead]:top-0 [&_thead]:z-99",
        trSelectedClass: "bg-blue-50 dark:bg-blue-700",
        thSortableClass:
            "cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600",
        thSortedClass: "bg-gray-100 dark:bg-gray-600 font-semibold",
        thSortIconClass: "ml-1",
        thStickyClass: "sticky-th sticky left-0",
        tdStickyClass: "sticky-td sticky left-0",
        tdDetailClass:
            "bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300",
        thCheckboxClass: "w-12",
        thDetailedClass: "w-16",
        thPositionClass: "left-0",
        tdPositionClass: "left-0",
        mobileClass: "table-mobile block overflow-x-auto",
        mobileSortClass: "",
    },
    tabs: {
        rootClass: "tabs-wrapper",
        contentClass: "tabs-content p-4 flex-1",
        multilineClass: "is-multiline",
        expandedClass: "[&_.tab-link]:flex-1",
        verticalClass: "flex [&_.tabs]:block [&_.tab-link]:w-full",
        positionClass: (position: string): string => {
            if (position == "left") return "is-left [&_.tabs]:justify-start";
            else if (position == "centered")
                return "is-centered [&_.tabs]:justify-center";
            else if (position == "right")
                return "is-right [&_.tabs]:justify-end flex-row-reverse";
            return "is-left";
        },
        listClass: "tabs flex font-medium flex-wrap",
        typeClass: (type: string): string => {
            if (type == "toggle")
                return [
                    "toggle",
                    "text-gray-800",
                    "dark:text-gray-300",
                    "[&_tab-link]:border-default",
                    "[&_tab-link]:border",
                    "[&_tab-link]:border-gray-200",
                    "[&_tab-link]:dark:border-gray-600",
                ].join(" ");
            else if (type == "boxed")
                return [
                    "boxed",
                    "[&_.tab-link]:rounded-t-lg",
                    "text-gray-800",
                    "dark:text-gray-300",
                    "[&_tabs]:border-default",
                    "[&_tabs]:border-b",
                    "[&_tabs]:border-gray-200",
                    "[&_tabs]:dark:border-gray-600",
                ].join(" ");
            else if (type == "pills")
                return "pills [&_.tab-link]:rounded-lg text-gray-800 dark:text-gray-300";
            else
                return [
                    "default",
                    "text-gray-800",
                    "dark:text-gray-300",
                    "[&_tabs]:border-default",
                    "[&_tabs]:border-b",
                    "[&_tabs]:border-gray-200",
                    "[&_tabs]:dark:border-gray-600",
                ].join(" ");
        },
        sizeClass: (size: string): string => {
            if (size == "small") return "text-sm";
            else if (size == "medium") return "text-base";
            else if (size == "large") return "text-lg";
            return "text-sm";
        },
        tabPanelClass: "tab-item",
        tabClass: "tab-link py-3 px-4 flex items-center cursor-pointer",
        tabIconClass: "tab-icon me-2",
        tabLabelClass: "tab-title",
        tabActiveClass: "is-active",
        tabDisabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        transitioningClass: "is-transitioning",
    },
    tag: {
        rootClass: (): string => {
            const classes = [
                "tag",
                "bg-gray-100",
                "text-gray-800",
                "inline-flex",
                "items-center",
                "justify-center",
                "px-2",
                "py-1",
                "rounded-full",
                "text-xs",
                "font-bold",
            ];
            return classes.join(" ");
        },
        variantClass: "is-",
        sizeClass: (size: string): string => {
            if (size == "small") return "!text-xs";
            else if (size == "medium") return "!text-base";
            else if (size == "large") return "!text-lg";
            return "";
        },
        roundedClass: "rounded-full",
        badgeClass:
            "badge absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2",
        closeClass: "delete is-small ml-2 cursor-pointer",
    },
    taginput: {
        rootClass:
            "taginput relative control shadow-xs text-gray-700 dark:text-gray-300",
        containerClass: (): string => {
            const classes = [
                "taginput-container",
                "focus-within:ring-2",
                "cursor-text",
                "bg-gray-50",
                "dark:bg-gray-700",
                "border border-gray-200",
                "dark:border-gray-600",
                "rounded-lg",
                "flex",
                "items-center",
                "justify-start",
                "flex-wrap",
                "h-auto",
                "[&_.input]:focus:outline-none",
                "[&_.input]:border-none [&_.input]:shadow-none",
                "[&_.input]:shadow-none",
            ];
            return classes.join(" ");
        },
        itemClass: (): string => {
            const classes = [
                "tag",
                "m-1",
                "px-1",
                "rounded",
                "bg-gray-100",
                "inline-flex",
            ];
            return classes.join(" ");
        },
        variantClass: "is-",
        expandedClass: "w-full",
    },
    timepicker: {
        rootClass: "timepicker w-auto",
        contentClass: (): string => {
            const classes = [
                "timepicker-overlay",
                "w-auto",
                "p-4",
                "rounded-lg",
                "shadow-xs",
                "border",
                "border-gray-200",
                "bg-white",
                "dark:bg-gray-800",
                "dark:border-gray-600",
                "text-2xl",
            ];
            return classes.join(" ");
        },
        contentBackdropClass:
            "has-backdrop backdrop:bg-black/80 backdrop:backdrop-blur-sm",
        bodyClass:
            "timepicker-body flex justify-center items-center text-gray-700 dark:text-gray-300",
        separatorClass: "is-colon control",
        footerClass: "timepicker-footer flex",
        sizeClass: "is-",
        selectAttrs: {
            rootClass:
                "select control mx-2 font-bold [&_select]:appearance-none [&_select]:text-center",
        },
    },
    tooltip: {
        rootClass: "tooltip relative inline-flex",
        contentClass: (): string => {
            const classes = [
                "tooltip-content",
                "shadow-lg",
                "absolute",
                "w-auto",
                "whitespace-nowrap",
                "font-normal",
                "bg-gray-700",
                "dark:bg-gray-700",
                "text-white",
                "rounded-sm",
                "px-3",
                "py-1",
                "text-sm",
                "z-[38]",
                "before:absolute",
                "before:content-['']",
                "before:pointer-events-none",
                "before:z-[38]",
            ];
            return classes.join(" ");
        },
        triggerClass: "tooltip-trigger w-full",
        alwaysClass: "is-always opacity-100 visible",
        multilineClass: "is-multiline",
        variantClass: "is-",
        positionClass: "is-",
        teleportClass: "is-teleported",
    },
    tree: {
        rootClass: "tree menu",
        listClass:
            "menu-list divide-y divide-gray-100 dark:divide-gray-600 overflow-auto",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        emptyClass:
            "is-empty text-gray-500 dark:text-gray-400 text-center py-8",
        itemClass: (): string => {
            const classes = [
                "tree-item",
                "rounded-lg",
                "block",
                "px-4",
                "py-2",
                "font-medium",
                "text-gray-700",
                "dark:text-gray-300",
                "hover:bg-gray-100",
                "dark:hover:bg-gray-600",
                "cursor-pointer",
            ];
            return classes.join(" ");
        },
        itemLabelClass:
            "menu-item text-left w-full rounded [&_.icon]:mr-2 [&_.icon]:ml-1 ",
        itemIconClass: "tree-icon mr-2 text-gray-500 dark:text-gray-400",
        itemToggleIconClass:
            "tree-toggle-icon mr-2 text-gray-500 dark:text-gray-400",
        itemSelectedClass: "is-active bg-blue-500 text-white",
        itemDisabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        subtreeClass:
            "submenu ml-5 pl-1 border-l border-gray-200 dark:border-gray-600",
    },
    upload: {
        rootClass: (): string => {
            const classes = [
                "upload",
                "[&_input[type='file']]:cursor-pointer",
                "[&_input[type='file']]:absolute",
                "[&_input[type='file']]:top-0",
                "[&_input[type='file']]:left-0",
                "[&_input[type='file']]:w-full",
                "[&_input[type='file']]:h-full",
                "[&_input[type='file']]:opacity-0",
                "[&_input[type='file']]:outline-none",
                "[&_input[type='file']]:z-[-1]",
            ];
            return classes.join(" ");
        },
        dragzoneClass: (): string => {
            const classes = [
                "upload-draggable",
                "w-full",
                "bg-transparent",
                "cursor-pointer",
                "p-12",
                "border",
                "border-gray-500",
                "dark:border-gray-100",
                "text-gray-500",
                "dark:text-gray-400",
                "border-dashed",
                "rounded-lg",
            ];
            return classes.join(" ");
        },
        variantClass: "is-",
        expandedClass: "w-full",
        disabledClass:
            "is-disabled pointer-events-none cursor-not-allowed opacity-50",
        dragzoneHoveredClass: "is-hovered",
    },
};

export { tailwindConfig, tailwindConfig as config };
