module.exports = {
  extends: ["stylelint-config-standard"],
  plugins: ["stylelint-order"],
  rules: {
    "color-hex-case": "upper",
    "order/order": [
      "custom-properties",
      "dollar-variables",
      "at-rules",
      "declarations",
      {
        type: "at-rule",
        name: "supports"
      },
      {
        type: "at-rule",
        name: "media"
      },
      "rules"
    ]
  }
};
