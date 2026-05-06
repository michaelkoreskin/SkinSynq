import React from "react";
import Svg, { Path, Circle, Ellipse, Line, Defs, LinearGradient, Stop } from "react-native-svg";

interface SkincareTabIconProps {
  type: "cycle" | "routine" | "track" | "products" | "learn" | "home";
  focused: boolean;
  size?: number;
  color: string;
}

export function SkincareTabIcon({ 
  type, 
  focused, 
  size = 22, 
  color
}: SkincareTabIconProps) {
  const strokeWidth = focused ? 2 : 1.5;
  const viewBox = "0 0 24 24";

  const renderCycleIcon = () => (
    <Svg width={size} height={size} viewBox={viewBox} fill="none">
      {/* Simple crescent moon */}
      <Path
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        stroke={color}
        strokeWidth={strokeWidth}
        fill={focused ? color : "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={focused ? 0.9 : 1}
      />
    </Svg>
  );

  const renderRoutineIcon = () => (
    <Svg width={size} height={size} viewBox={viewBox} fill="none">
      <Defs>
        <LinearGradient id="bottleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={color} stopOpacity="0.1" />
          <Stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </LinearGradient>
      </Defs>
      
      {/* Bottle body */}
      <Path
        d="M9 8V6C9 4.9 9.9 4 11 4H13C14.1 4 15 4.9 15 6V8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      
      {/* Main bottle */}
      <Path
        d="M8 8H16C16.6 8 17 8.4 17 9V19C17 19.6 16.6 20 16 20H8C7.4 20 7 19.6 7 19V9C7 8.4 7.4 8 8 8Z"
        stroke={color}
        strokeWidth={strokeWidth}
        fill={focused ? "url(#bottleGradient)" : "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Dropper cap */}
      <Path
        d="M10.5 4V2.5C10.5 2.2 10.7 2 11 2H13C13.3 2 13.5 2.2 13.5 2.5V4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      
      {/* Dropper tube */}
      <Line
        x1="12"
        y1="4"
        x2="12"
        y2="12"
        stroke={color}
        strokeWidth="1"
        opacity="0.6"
      />
      
      {/* Micro-detail: liquid drop */}
      <Ellipse
        cx="12"
        cy="13"
        rx="1.5"
        ry="2"
        fill={color}
        opacity="0.4"
      />
      
      {/* Liquid level indicator */}
      <Line
        x1="8.5"
        y1="16"
        x2="15.5"
        y2="16"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.3"
      />
    </Svg>
  );

  const renderProductsIcon = () => (
    <Svg width={size} height={size} viewBox={viewBox} fill="none">
      <Defs>
        <LinearGradient id="bagGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={color} stopOpacity="0.08" />
          <Stop offset="100%" stopColor={color} stopOpacity="0.03" />
        </LinearGradient>
      </Defs>
      
      {/* Shopping bag body */}
      <Path
        d="M6 7L4 9V19C4 19.6 4.4 20 5 20H19C19.6 20 20 19.6 20 19V9L18 7H6Z"
        stroke={color}
        strokeWidth={strokeWidth}
        fill={focused ? "url(#bagGradient)" : "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Bag handles */}
      <Path
        d="M8 7V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      
      {/* Micro-detail: fold lines */}
      <Line
        x1="6"
        y1="9"
        x2="18"
        y2="9"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.3"
      />
      
      {/* Brand tag */}
      <Path
        d="M14 12H17C17.3 12 17.5 12.2 17.5 12.5V14.5C17.5 14.8 17.3 15 17 15H14V12Z"
        stroke={color}
        strokeWidth="0.8"
        fill={focused ? color : "none"}
        opacity="0.5"
      />
      
      {/* Luxury detail: small logo placeholder */}
      <Circle
        cx="15.5"
        cy="13.5"
        r="0.8"
        stroke={color}
        strokeWidth="0.6"
        opacity="0.6"
      />
    </Svg>
  );

  const renderLearnIcon = () => (
    <Svg width={size} height={size} viewBox={viewBox} fill="none">
      <Defs>
        <LinearGradient id="bookGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={color} stopOpacity="0.06" />
          <Stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </LinearGradient>
      </Defs>
      
      {/* Book cover */}
      <Path
        d="M4 6C4 4.9 4.9 4 6 4H18C19.1 4 20 4.9 20 6V18C20 19.1 19.1 20 18 20H6C4.9 20 4 19.1 4 18V6Z"
        stroke={color}
        strokeWidth={strokeWidth}
        fill={focused ? "url(#bookGradient)" : "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Book spine */}
      <Line
        x1="12"
        y1="4"
        x2="12"
        y2="20"
        stroke={color}
        strokeWidth={strokeWidth}
        opacity="0.4"
      />
      
      {/* Pages detail */}
      <Line
        x1="8"
        y1="8"
        x2="16"
        y2="8"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.3"
      />
      <Line
        x1="8"
        y1="10"
        x2="16"
        y2="10"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.3"
      />
      <Line
        x1="8"
        y1="12"
        x2="14"
        y2="12"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.3"
      />
      
      {/* Micro-detail: ribbon bookmark */}
      <Path
        d="M16 4V12L17.5 10.5L19 12V4"
        stroke={color}
        strokeWidth="1"
        fill={focused ? color : "none"}
        opacity="0.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );

  const renderTrackIcon = () => (
    <Svg width={size} height={size} viewBox={viewBox} fill="none">
      {/* Thin plus icon for Track */}
      <Line
        x1="12"
        y1="5"
        x2="12"
        y2="19"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <Line
        x1="5"
        y1="12"
        x2="19"
        y2="12"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </Svg>
  );

  const renderHomeIcon = () => (
    <Svg width={size} height={size} viewBox={viewBox} fill="none">
      <Defs>
        <LinearGradient id="homeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={color} stopOpacity="0.08" />
          <Stop offset="100%" stopColor={color} stopOpacity="0.03" />
        </LinearGradient>
      </Defs>

      {/* House roof */}
      <Path
        d="M3 12L12 3L21 12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* House body */}
      <Path
        d="M5 10V19C5 19.6 5.4 20 6 20H18C18.6 20 19 19.6 19 19V10"
        stroke={color}
        strokeWidth={strokeWidth}
        fill={focused ? "url(#homeGradient)" : "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Door */}
      <Path
        d="M9 20V14C9 13.4 9.4 13 10 13H14C14.6 13 15 13.4 15 14V20"
        stroke={color}
        strokeWidth={strokeWidth}
        fill={focused ? color : "none"}
        opacity={focused ? 0.3 : 1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );

  switch (type) {
    case "home":
      return renderHomeIcon();
    case "cycle":
      return renderCycleIcon();
    case "routine":
      return renderRoutineIcon();
    case "products":
      return renderProductsIcon();
    case "learn":
      return renderLearnIcon();
    case "track":
      return renderTrackIcon();
    default:
      return renderCycleIcon();
  }
}