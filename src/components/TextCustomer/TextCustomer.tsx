import type {
  ComponentProps,
  CSSProperties,
  HTMLAttributes,
  ReactNode,
} from "react";
import { Typography } from "antd";

type TextVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "p"
  | "span"
  | "strong"
  | "label"
  | "small"
  | "blockquote";

type AntdTextProps = ComponentProps<typeof Typography.Text>;

export interface TextCustomerProps
  extends Omit<HTMLAttributes<HTMLElement>, "color"> {
  variant?: TextVariant;
  children?: ReactNode;
  color?: CSSProperties["color"];
  fontSize?: CSSProperties["fontSize"];
  fontWeight?: CSSProperties["fontWeight"];
  lineHeight?: CSSProperties["lineHeight"];
  textAlign?: CSSProperties["textAlign"];
  italic?: boolean;
  underline?: boolean;
  delete?: boolean;
  mark?: boolean;
  code?: boolean;
  ellipsis?: AntdTextProps["ellipsis"];
  copyable?: AntdTextProps["copyable"];
  editable?: AntdTextProps["editable"];
  htmlFor?: string;
}

const variantClasses: Record<TextVariant, string> = {
  h1: "text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-tight tracking-tight text-[#17221F]",
  h2: "text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-tight text-[#17221F]",
  h3: "text-[clamp(1.375rem,2vw,2rem)] font-bold leading-snug text-[#17221F]",
  h4: "text-xl font-semibold leading-snug text-[#17221F]",
  h5: "text-lg font-semibold leading-snug text-[#17221F]",
  p: "text-sm leading-8 text-[#53645A]",
  span: "text-base text-[#17221F]",
  strong: "font-semibold text-[#17221F]",
  label: "mb-1 block text-sm font-medium text-[#17221F]",
  small: "text-xs text-[#69766F]",
  blockquote:
    "border-l-4 border-[#1E7257] bg-[#E9F3ED] py-2 pl-4 italic text-[#53645A]",
};

const TextCustomer = ({
  variant = "p",
  children,
  className,
  style,
  color,
  fontSize,
  fontWeight,
  lineHeight,
  textAlign,
  italic,
  underline,
  delete: deleteText,
  mark,
  code,
  ellipsis,
  copyable,
  editable,
  ...htmlProps
}: TextCustomerProps) => {
  const textStyle: CSSProperties = {
    color,
    fontSize,
    fontWeight,
    lineHeight,
    textAlign,
    ...style,
  };

  return (
    <Typography.Text
      {...htmlProps}
      component={variant}
      className={className?.trim() ? className : variantClasses[variant]}
      style={textStyle}
      italic={italic}
      underline={underline}
      delete={deleteText}
      mark={mark}
      code={code}
      ellipsis={ellipsis}
      copyable={copyable}
      editable={editable}
    >
      {children}
    </Typography.Text>
  );
};

export default TextCustomer;