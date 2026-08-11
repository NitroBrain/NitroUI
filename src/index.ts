import styles from "./index.css?inline";

if (typeof document !== "undefined") {
  const styleId = "nitrobrain-ui-styles";
  if (!document.getElementById(styleId)) {
    const styleElement = document.createElement("style");
    styleElement.id = styleId;
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);
  }
}

export * from "./components";
