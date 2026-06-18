export function EmrldcoHeadScript() {
  return (
    <script
      suppressHydrationWarning
      {...{
        nowprocket: "",
        "data-noptimize": "1",
        "data-cfasync": "false",
        "data-wpfc-render": "false",
        "seraph-accel-crit": "1",
        "data-no-defer": "1",
      }}
      dangerouslySetInnerHTML={{
        __html: `(function () {
    var script = document.createElement("script");
    script.async = 1;
    script.src = 'https://emrldco.com/NTQwOTY2.js?t=540966';
    document.head.appendChild(script);
})();`,
      }}
    />
  );
}
