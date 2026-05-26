import React from "react";
import { Column } from "@ant-design/plots";
import {
  CHART_COLORS,
  COMMON_CONFIG,
  createAxisConfig,
  formatCurrency,
} from "@utils/chartConfig";

const data = [
  { type: "家具家电", sales: 3892.5 },
  { type: "粮油副食", sales: 5245.75 },
  { type: "生鲜水果", sales: 6123.0 },
  { type: "美容洗护", sales: 14567.25 },
  { type: "母婴用品", sales: 4833.5 },
  { type: "进口食品", sales: 3890.0 },
  { type: "食品饮料", sales: 3845.5 },
  { type: "家庭清洁", sales: 3812.75 },
];

const DemoColumn = () => {
  const config = {
    ...COMMON_CONFIG,
    height: 350,
    data,
    xField: "type",
    yField: "sales",
    color: CHART_COLORS.primary,
    label: {
      style: { fill: "#FFFFFF", opacity: 0.6 },
      formatter: (datum: { sales: number }) => formatCurrency(datum.sales),
    },
    ...createAxisConfig({
      xAlias: "类别",
      yAlias: "销售额",
      formatYAsCurrency: true,
    }),
  };

  return <Column {...config} />;
};

export default DemoColumn;
