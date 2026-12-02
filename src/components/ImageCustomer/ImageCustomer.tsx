import { useState } from "react";
import type { CSSProperties } from "react";
import { Image } from "antd";
import type { ImageProps } from "antd";

type ObjectFit = CSSProperties["objectFit"];

export interface CustomImageProps
  extends Omit<
    ImageProps,
    | "alt"
    | "className"
    | "fallback"
    | "height"
    | "src"
    | "style"
    | "width"
  > {
  src?: string;
  alt?: string;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  rounded?: CSSProperties["borderRadius"];
  aspectRatio?: CSSProperties["aspectRatio"];
  objectFit?: ObjectFit;
  fallback?: string;
  className?: string;
  style?: CSSProperties;
}

type ImageState = {
  source: string | undefined;
  displaySource: string | undefined;
  status: "loading" | "loaded" | "error";
};

const CustomImage = ({
  src,
  alt = "",
  width,
  height,
  rounded = "0.75rem",
  aspectRatio,
  objectFit = "cover",
  preview = true,
  fallback,
  className = "",
  style,
  loading = "lazy",
  onLoad,
  onError,
  ...imageProps
}: CustomImageProps) => {
  const [imageState, setImageState] = useState<ImageState | null>(null);
  const source = src || fallback;
  const stateMatchesSource = imageState !== null && imageState.source === source;
  const displaySource = stateMatchesSource ? imageState.displaySource : source;
  const hasFailed =
    stateMatchesSource && imageState.status === "error";
  const isLoading =
    Boolean(displaySource) &&
    !(stateMatchesSource && imageState.status === "loaded") &&
    !hasFailed;

  const handleLoad: NonNullable<ImageProps["onLoad"]> = (event) => {
    setImageState({
      source,
      displaySource,
      status: "loaded",
    });
    onLoad?.(event);
  };

  const handleError: NonNullable<ImageProps["onError"]> = (event) => {
    if (fallback && displaySource !== fallback) {
      setImageState({
        source,
        displaySource: fallback,
        status: "loading",
      });
    } else {
      setImageState({
        source,
        displaySource,
        status: "error",
      });
    }
    onError?.(event);
  };

  const containerStyle: CSSProperties = {
    width,
    height,
    aspectRatio,
    borderRadius: rounded,
    ...style,
  };

  return (
    <div
      className={`relative inline-flex overflow-hidden transition-transform duration-300 hover:scale-[1.02] ${className}`}
      style={containerStyle}
      aria-busy={isLoading}
    >
      {displaySource && !hasFailed ? (
        <Image
          {...imageProps}
          src={displaySource}
          alt={alt}
          width={width}
          height={height}
          preview={preview}
          loading={loading}
          className={className}
          style={{ objectFit }}
          onLoad={handleLoad}
          onError={handleError}
        />
      ) : (
        <div
          role="img"
          aria-label={alt || "Image unavailable"}
          className="flex min-h-30 min-w-30 items-center justify-center bg-[#F7F9F6] px-4 text-center text-xs text-[#69766F]"
          style={containerStyle}
        >
          {alt || "Image unavailable"}
        </div>
      )}
      {isLoading && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse bg-[#F7F9F6]"
        />
      )}
    </div>
  );
};

export default CustomImage;