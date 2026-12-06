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

export interface TextCustomerProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "color"
> {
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
    ...style,
    ...(color !== undefined && { color }),
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(lineHeight !== undefined && { lineHeight }),
    ...(textAlign !== undefined && { textAlign }),
  };

  return (
    <div className="">
      <Typography.Text
        {...htmlProps}
        component={variant}
        className={className}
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
    </div>
  );
};

export default TextCustomer;
