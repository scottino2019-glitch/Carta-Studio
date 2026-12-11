import React from 'react';
import { Heart, Square, Circle, Star } from 'lucide-react';
import { MONTH_NAMES_IT, WEEKDAYS_IT_MON, getLuminance, hexToRgba, isDarkColor } from '../data/presets';
import { PlannerElement } from '../types/planner';

interface Props {
  element: PlannerElement;
  isSelected: boolean;
  isEditing: boolean;
  isExporting: boolean;
  onStartEdit: () => void;
  onChange: (patch: Partial<PlannerElement>) => void;
}

export const PlannerElementRenderer: React.FC<Props> = ({
  element,
  isSelected,
  isEditing,
  isExporting,
  onStartEdit,
  onChange,
}) => {
  const interactive = (isSelected || isEditing) && !isExporting;

  const baseTextStyle: React.CSSProperties = {
    fontFamily: element.fontFamily,
    fontSize: `${element.fontSize}px`,
    color: element.fontColor,
    fontWeight: element.fontWeight,
    fontStyle: element.fontStyle,
    textAlign: element.textAlign,
  };

  const stopDragWhenEditing = (e: React.PointerEvent) => {
    if (interactive) {
      e.stopPropagation();
    }
  };

  if (element.type === 'text') {
    return (
      <div
        className="w-full h-full flex items-center justify-center relative"
        style={{
          backgroundColor: element.bgColor,
          border:
            element.borderWidth > 0
              ? `${element.borderWidth}px solid ${element.borderColor}`
              : 'none',
          borderRadius: '6px',
          padding: '6px 10px',
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        <textarea
          value={element.textContent ?? ''}
          onChange={(e) => onChange({ textContent: e.target.value })}
          onPointerDown={stopDragWhenEditing}
          readOnly={!interactive}
          className={`w-full h-full resize-none bg-transparent outline-none border-none overflow-hidden leading-snug ${
            interactive ? 'pointer-events-auto cursor-text focus:bg-black/[0.04] rounded' : 'pointer-events-none select-none'
          }`}
          style={{
            ...baseTextStyle,
            textDecoration: element.textDecoration === 'underline' ? 'underline' : 'none',
            backgroundImage:
              element.textDecoration === 'highlight'
                ? `linear-gradient(transparent 56%, ${hexToRgba(element.accentColor, 0.45)} 56%)`
                : undefined,
          }}
        />
      </div>
    );
  }

  if (element.type === 'emoji') {
    const emojiSize = Math.max(20, Math.round(Math.min(element.width, element.height) * 0.78));
    return (
      <div
        className="w-full h-full flex items-center justify-center select-none pointer-events-none"
        style={{
          fontSize: `${emojiSize}px`,
          lineHeight: 1,
          filter: element.emojiData?.shadow
            ? 'drop-shadow(0 4px 6px rgba(15, 23, 42, 0.28))'
            : undefined,
        }}
      >
        {element.emojiData?.emoji ?? '⭐'}
      </div>
    );
  }

  if (element.type === 'washi') {
    const pattern = element.washiData?.pattern ?? 'stripes';
    const sec = element.washiData?.secondaryColor ?? '#FFFFFF';
    let bgImage = 'none';
    let bgSize = 'auto';
    if (pattern === 'stripes') {
      bgImage = `repeating-linear-gradient(-45deg, transparent, transparent 7px, ${hexToRgba(sec, 0.45)} 7px, ${hexToRgba(sec, 0.45)} 13px)`;
    } else if (pattern === 'dots') {
      bgImage = `radial-gradient(${hexToRgba(sec, 0.6)} 2.5px, transparent 2.5px)`;
      bgSize = '14px 14px';
    } else if (pattern === 'grid') {
      bgImage = `linear-gradient(to right, ${hexToRgba(sec, 0.45)} 1.5px, transparent 1.5px), linear-gradient(to bottom, ${hexToRgba(sec, 0.45)} 1.5px, transparent 1.5px)`;
      bgSize = '12px 12px';
    }

    return (
      <div
        className="w-full h-full relative flex items-center justify-center select-none"
        style={{
          backgroundColor: element.bgColor,
          backgroundImage: bgImage,
          backgroundSize: bgSize,
          clipPath:
            'polygon(4px 0%, calc(100% - 4px) 0%, 100% 18%, calc(100% - 3px) 36%, 100% 54%, calc(100% - 3px) 74%, 100% 90%, calc(100% - 4px) 100%, 4px 100%, 0% 85%, 3px 68%, 0% 50%, 3px 32%, 0% 15%)',
          boxShadow: '0 2px 5px rgba(0,0,0,0.12)',
        }}
      >
        {pattern === 'hearts' && (
          <div
            className="w-full overflow-hidden whitespace-nowrap text-center tracking-[0.45em] text-xs opacity-75 pointer-events-none"
            style={{ color: sec }}
          >
            ♥ ♥ ♥ ♥ ♥ ♥ ♥ ♥ ♥ ♥
          </div>
        )}
      </div>
    );
  }

  if (element.type === 'postit') {
    const variant = element.postitData?.variant ?? 'classic';
    const tapeColor = element.postitData?.tapeColor ?? '#93C5FD';
    const pinColor = element.postitData?.pinColor ?? '#DC2626';

    return (
      <div
        className="w-full h-full relative"
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        {/* Optional top tape */}
        {variant === 'taped' && (
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 z-20 opacity-85 pointer-events-none"
            style={{
              backgroundColor: tapeColor,
              transform: 'rotate(-2deg)',
              clipPath:
                'polygon(3px 0, calc(100% - 3px) 0, 100% 30%, calc(100% - 2px) 60%, 100% 100%, 0 100%, 2px 65%, 0 30%)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
            }}
          />
        )}

        {/* Optional pushpin */}
        {variant === 'pinned' && (
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <div
              className="w-5 h-5 rounded-full border-2 border-white/70"
              style={{
                background: `radial-gradient(circle at 35% 30%, #ffffff99, ${pinColor} 65%)`,
                boxShadow: '0 4px 5px rgba(0,0,0,0.35)',
              }}
            />
          </div>
        )}

        <div
          className="w-full h-full flex flex-col relative overflow-hidden"
          style={{
            backgroundColor: element.bgColor,
            border:
              variant === 'chalk'
                ? `2px dashed ${element.borderColor}`
                : `${element.borderWidth}px solid ${element.borderColor}`,
            borderRadius: variant === 'classic' ? '2px 2px 18px 2px' : '4px',
            boxShadow:
              variant === 'chalk'
                ? '0 4px 12px rgba(0,0,0,0.3)'
                : '2px 6px 14px rgba(15, 23, 42, 0.18)',
            padding: variant === 'pinned' || variant === 'taped' ? '22px 14px 14px' : '14px',
          }}
        >
          {/* Torn top accent */}
          {variant === 'torn' && (
            <div
              className="absolute top-0 left-0 right-0 h-2.5 pointer-events-none opacity-35"
              style={{
                background: `repeating-linear-gradient(90deg, ${element.borderColor} 0 6px, transparent 6px 12px)`,
              }}
            />
          )}

          {/* Classic dog-ear fold */}
          {variant === 'classic' && (
            <div
              className="absolute bottom-0 right-0 w-6 h-6 pointer-events-none"
              style={{
                background: `linear-gradient(135deg, rgba(0,0,0,0.08) 48%, rgba(255,255,255,0.45) 50%, rgba(0,0,0,0.05) 100%)`,
                borderTopLeftRadius: '4px',
              }}
            />
          )}

          <textarea
            value={element.postitData?.text ?? ''}
            onChange={(e) =>
              onChange({
                postitData: { ...element.postitData!, text: e.target.value },
              })
            }
            onPointerDown={stopDragWhenEditing}
            readOnly={!interactive}
            className={`w-full h-full resize-none bg-transparent outline-none border-none leading-snug ${
              interactive ? 'pointer-events-auto cursor-text focus:bg-black/[0.04] rounded' : 'pointer-events-none select-none'
            }`}
            style={baseTextStyle}
          />
        </div>
      </div>
    );
  }

  if (element.type === 'bubble') {
    const shape = element.bubbleData?.shape ?? 'cloud';
    const dash = element.bubbleData?.strokeStyle === 'dashed' ? '6 4' : undefined;

    const renderShapeSvg = () => {
      const commonProps = {
        fill: element.bgColor,
        stroke: element.borderColor,
        strokeWidth: element.borderWidth,
        strokeDasharray: dash,
        vectorEffect: 'non-scaling-stroke' as const,
        strokeLinejoin: 'round' as const,
        strokeLinecap: 'round' as const,
      };

      switch (shape) {
        case 'cloud':
          return (
            <svg viewBox="0 0 220 150" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M52,126 C26,126 10,108 10,88 C10,70 23,55 41,52 C44,28 66,12 93,12 C113,12 130,22 140,37 C148,32 158,30 168,32 C190,36 208,55 208,80 C208,106 189,126 164,126 Z"
                {...commonProps}
              />
            </svg>
          );
        case 'thought':
          return (
            <svg viewBox="0 0 220 170" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M54,118 C28,118 12,101 12,82 C12,64 25,50 42,47 C46,24 67,10 94,10 C114,10 131,19 140,34 C148,29 158,27 168,29 C190,33 208,51 208,75 C208,99 189,118 164,118 Z"
                {...commonProps}
              />
              <circle cx="52" cy="136" r="10" {...commonProps} />
              <circle cx="32" cy="155" r="6" {...commonProps} />
            </svg>
          );
        case 'speech-round':
          return (
            <svg viewBox="0 0 220 160" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M36,12 L184,12 C200,12 210,24 210,40 L210,98 C210,114 200,126 184,126 L88,126 L48,150 L58,126 L36,126 C20,126 10,114 10,98 L10,40 C10,24 20,12 36,12 Z"
                {...commonProps}
              />
            </svg>
          );
        case 'speech-square':
          return (
            <svg viewBox="0 0 220 160" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M16,12 L204,12 L204,124 L82,124 L46,150 L54,124 L16,124 Z"
                {...commonProps}
              />
            </svg>
          );
        case 'ribbon':
          return (
            <svg viewBox="0 0 260 80" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M10,22 L38,22 L38,68 L10,68 L22,45 Z"
                fill={hexToRgba(element.borderColor, 0.25)}
                stroke={element.borderColor}
                strokeWidth={element.borderWidth}
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M250,22 L222,22 L222,68 L250,68 L238,45 Z"
                fill={hexToRgba(element.borderColor, 0.25)}
                stroke={element.borderColor}
                strokeWidth={element.borderWidth}
                vectorEffect="non-scaling-stroke"
              />
              <rect x="30" y="10" width="200" height="50" rx="4" {...commonProps} />
            </svg>
          );
        case 'star':
          return (
            <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="w-full h-full">
              <polygon
                points="100,10 126,68 188,74 140,116 155,178 100,145 45,178 60,116 12,74 74,68"
                {...commonProps}
              />
            </svg>
          );
        case 'heart':
          return (
            <svg viewBox="0 0 200 185" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M100,172 C100,172 16,118 16,60 C16,30 39,12 64,12 C81,12 94,22 100,34 C106,22 119,12 136,12 C161,12 184,30 184,60 C184,118 100,172 100,172 Z"
                {...commonProps}
              />
            </svg>
          );
      }
    };

    const paddingMap: Record<typeof shape, string> = {
      cloud: '22% 16% 22% 16%',
      thought: '16% 16% 34% 16%',
      'speech-round': '12% 12% 26% 12%',
      'speech-square': '12% 12% 26% 12%',
      ribbon: '12% 16% 24% 16%',
      star: '28% 24% 24% 24%',
      heart: '22% 20% 28% 20%',
    };

    return (
      <div
        className="w-full h-full relative flex items-center justify-center"
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        <div className="absolute inset-0 pointer-events-none">{renderShapeSvg()}</div>
        <div
          className="relative z-10 w-full h-full flex items-center justify-center"
          style={{ padding: paddingMap[shape] }}
        >
          <textarea
            value={element.bubbleData?.text ?? ''}
            onChange={(e) =>
              onChange({
                bubbleData: { ...element.bubbleData!, text: e.target.value },
              })
            }
            onPointerDown={stopDragWhenEditing}
            readOnly={!interactive}
            className={`w-full h-full resize-none bg-transparent outline-none border-none leading-tight overflow-hidden ${
              interactive ? 'pointer-events-auto cursor-text focus:bg-black/[0.04] rounded' : 'pointer-events-none select-none'
            }`}
            style={baseTextStyle}
          />
        </div>
      </div>
    );
  }

  if (element.type === 'calendar') {
    const cal = element.calendarData!;
    const monthName = MONTH_NAMES_IT[cal.month] ?? 'Gennaio';
    const firstDay = new Date(cal.year, cal.month, 1).getDay(); // 0 Sun .. 6 Sat
    const offset = cal.startMonday ? (firstDay === 0 ? 6 : firstDay - 1) : firstDay;
    const daysInMonth = new Date(cal.year, cal.month + 1, 0).getDate();
    const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;
    const rows = totalCells / 7;
    const dayLabels = cal.startMonday
      ? ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']
      : ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];

    return (
      <div
        className="w-full h-full flex flex-col overflow-hidden"
        style={{
          backgroundColor: element.bgColor,
          border: `${element.borderWidth}px solid ${element.borderColor}`,
          borderRadius: '8px',
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        {/* Header */}
        <div
          className="px-4 py-2 flex items-center justify-between shrink-0"
          style={{
            backgroundColor: cal.showHeaderBanner ? element.accentColor : 'transparent',
            color: cal.showHeaderBanner ? '#FFFFFF' : element.fontColor,
            borderBottom: cal.showHeaderBanner ? 'none' : `1.5px solid ${element.borderColor}`,
          }}
        >
          <span
            className="font-bold tracking-tight"
            style={{
              fontFamily: element.fontFamily,
              fontSize: `${Math.round(element.fontSize * 1.4)}px`,
              fontStyle: element.fontStyle,
            }}
          >
            {monthName} {cal.year}
          </span>
          <span
            className="opacity-80 font-medium tabular-nums"
            style={{ fontSize: `${Math.max(11, Math.round(element.fontSize * 0.8))}px` }}
          >
            {daysInMonth} giorni
          </span>
        </div>

        {/* Day names */}
        <div
          className="grid grid-cols-7 shrink-0 text-center font-semibold py-1.5"
          style={{
            borderBottom: `1px solid ${hexToRgba(element.borderColor, 0.45)}`,
            backgroundColor: hexToRgba(element.accentColor, 0.1),
            color: element.fontColor,
            fontFamily: element.fontFamily,
            fontSize: `${Math.max(11, Math.round(element.fontSize * 0.9))}px`,
          }}
        >
          {dayLabels.map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Grid of days */}
        <div
          className="grid grid-cols-7 flex-1 min-h-0"
          style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: totalCells }).map((_, idx) => {
            const dayNum = idx - offset + 1;
            const isValid = dayNum >= 1 && dayNum <= daysInMonth;
            const colIdx = idx % 7;
            const isLastCol = colIdx === 6;
            const isLastRow = idx >= totalCells - 7;

            return (
              <div
                key={idx}
                className="flex flex-col p-1.5 min-h-0 overflow-hidden"
                style={{
                  borderRight: isLastCol
                    ? 'none'
                    : `1px solid ${hexToRgba(element.borderColor, 0.3)}`,
                  borderBottom: isLastRow
                    ? 'none'
                    : `1px solid ${hexToRgba(element.borderColor, 0.3)}`,
                  backgroundColor: !isValid
                    ? hexToRgba(element.borderColor, 0.06)
                    : 'transparent',
                }}
              >
                {isValid && (
                  <>
                    <div
                      className="font-bold leading-none mb-0.5 tabular-nums select-none"
                      style={{
                        color: element.accentColor,
                        fontFamily: element.fontFamily,
                        fontSize: `${Math.max(11, Math.round(element.fontSize * 0.95))}px`,
                      }}
                    >
                      {dayNum}
                    </div>
                    <textarea
                      value={cal.entries[dayNum] ?? ''}
                      onChange={(e) =>
                        onChange({
                          calendarData: {
                            ...cal,
                            entries: { ...cal.entries, [dayNum]: e.target.value },
                          },
                        })
                      }
                      onPointerDown={stopDragWhenEditing}
                      readOnly={!interactive}
                      className={`w-full flex-1 min-h-0 resize-none bg-transparent outline-none border-none leading-tight overflow-hidden ${
                        interactive
                          ? 'pointer-events-auto cursor-text focus:bg-black/[0.05] rounded'
                          : 'pointer-events-none select-none'
                      }`}
                      style={baseTextStyle}
                    />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (element.type === 'weekly') {
    const wk = element.weeklyData!;
    const days = WEEKDAYS_IT_MON;

    return (
      <div
        className="w-full h-full flex flex-col overflow-hidden"
        style={{
          backgroundColor: element.bgColor,
          border: `${element.borderWidth}px solid ${element.borderColor}`,
          borderRadius: '8px',
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        <div
          className="px-4 py-2 shrink-0 flex items-center"
          style={{
            backgroundColor: element.accentColor,
            color: '#FFFFFF',
          }}
        >
          <input
            type="text"
            value={wk.title}
            onChange={(e) =>
              onChange({ weeklyData: { ...wk, title: e.target.value } })
            }
            onPointerDown={stopDragWhenEditing}
            readOnly={!interactive}
            className={`w-full bg-transparent outline-none border-none font-bold text-white placeholder-white/70 ${
              interactive ? 'pointer-events-auto cursor-text' : 'pointer-events-none select-none'
            }`}
            style={{
              fontFamily: element.fontFamily,
              fontSize: `${Math.round(element.fontSize * 1.25)}px`,
              fontStyle: element.fontStyle,
            }}
          />
        </div>

        {wk.layout === 'grid' ? (
          <div className="grid grid-cols-2 grid-rows-4 flex-1 min-h-0">
            {[...days, 'Note & Priorità'].map((day, idx) => {
              const isRight = idx % 2 === 1;
              const isBottom = idx >= 6;
              return (
                <div
                  key={day}
                  className="flex flex-col p-2 min-h-0"
                  style={{
                    borderRight: isRight
                      ? 'none'
                      : `1px solid ${hexToRgba(element.borderColor, 0.35)}`,
                    borderBottom: isBottom
                      ? 'none'
                      : `1px solid ${hexToRgba(element.borderColor, 0.35)}`,
                  }}
                >
                  <div
                    className="font-bold uppercase tracking-wide mb-1 select-none leading-tight"
                    style={{
                      color: element.accentColor,
                      fontFamily: element.fontFamily,
                      fontSize: `${Math.max(11, Math.round(element.fontSize * 0.9))}px`,
                    }}
                  >
                    {day}
                  </div>
                  <textarea
                    value={wk.days[day] ?? ''}
                    onChange={(e) =>
                      onChange({
                        weeklyData: {
                          ...wk,
                          days: { ...wk.days, [day]: e.target.value },
                        },
                      })
                    }
                    onPointerDown={stopDragWhenEditing}
                    readOnly={!interactive}
                    className={`w-full flex-1 min-h-0 resize-none bg-transparent outline-none border-none leading-snug overflow-hidden ${
                      interactive
                        ? 'pointer-events-auto cursor-text focus:bg-black/[0.05] rounded'
                        : 'pointer-events-none select-none'
                    }`}
                    style={baseTextStyle}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col flex-1 min-h-0">
            {days.map((day, idx) => (
              <div
                key={day}
                className="flex items-stretch flex-1 min-h-0"
                style={{
                  borderBottom:
                    idx === days.length - 1
                      ? 'none'
                      : `1px solid ${hexToRgba(element.borderColor, 0.35)}`,
                }}
              >
                <div
                  className="shrink-0 px-3 py-1.5 font-bold flex items-center select-none"
                  style={{
                    minWidth: `${Math.max(100, Math.round(element.fontSize * 6.2))}px`,
                    color: element.accentColor,
                    fontFamily: element.fontFamily,
                    fontSize: `${Math.max(12, Math.round(element.fontSize * 0.95))}px`,
                    borderRight: `1px solid ${hexToRgba(element.borderColor, 0.3)}`,
                    backgroundColor: hexToRgba(element.accentColor, 0.08),
                  }}
                >
                  {day}
                </div>
                <textarea
                  value={wk.days[day] ?? ''}
                  onChange={(e) =>
                    onChange({
                      weeklyData: {
                        ...wk,
                        days: { ...wk.days, [day]: e.target.value },
                      },
                    })
                  }
                  onPointerDown={stopDragWhenEditing}
                  readOnly={!interactive}
                  className={`flex-1 px-2.5 py-1 resize-none bg-transparent outline-none border-none leading-snug overflow-hidden ${
                    interactive
                      ? 'pointer-events-auto cursor-text focus:bg-black/[0.05]'
                      : 'pointer-events-none select-none'
                  }`}
                  style={baseTextStyle}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (element.type === 'daily') {
    const dl = element.dailyData!;
    const hours: number[] = [];
    for (let h = dl.startHour; h <= dl.endHour; h++) hours.push(h);

    return (
      <div
        className="w-full h-full flex flex-col overflow-hidden"
        style={{
          backgroundColor: element.bgColor,
          border: `${element.borderWidth}px solid ${element.borderColor}`,
          borderRadius: '8px',
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        <div
          className="px-3.5 py-2 shrink-0"
          style={{ backgroundColor: element.accentColor, color: '#FFFFFF' }}
        >
          <input
            type="text"
            value={dl.title}
            onChange={(e) =>
              onChange({ dailyData: { ...dl, title: e.target.value } })
            }
            onPointerDown={stopDragWhenEditing}
            readOnly={!interactive}
            className={`w-full bg-transparent outline-none border-none font-bold text-white ${
              interactive ? 'pointer-events-auto cursor-text' : 'pointer-events-none select-none'
            }`}
            style={{
              fontFamily: element.fontFamily,
              fontSize: `${Math.round(element.fontSize * 1.2)}px`,
              fontStyle: element.fontStyle,
            }}
          />
        </div>
        <div className="flex flex-col flex-1 min-h-0">
          {hours.map((h, idx) => {
            const label = `${String(h).padStart(2, '0')}:00`;
            return (
              <div
                key={h}
                className="flex items-center flex-1 min-h-0 px-3 gap-2"
                style={{
                  borderBottom:
                    idx === hours.length - 1
                      ? 'none'
                      : `1px solid ${hexToRgba(element.borderColor, 0.28)}`,
                }}
              >
                <span
                  className="shrink-0 font-bold tabular-nums select-none leading-none"
                  style={{
                    color: element.accentColor,
                    fontFamily: element.fontFamily,
                    fontSize: `${element.fontSize}px`,
                    minWidth: `${Math.max(48, Math.round(element.fontSize * 3.4))}px`,
                  }}
                >
                  {label}
                </span>
                <input
                  type="text"
                  value={dl.entries[label] ?? ''}
                  onChange={(e) =>
                    onChange({
                      dailyData: {
                        ...dl,
                        entries: { ...dl.entries, [label]: e.target.value },
                      },
                    })
                  }
                  onPointerDown={stopDragWhenEditing}
                  readOnly={!interactive}
                  className={`flex-1 min-w-0 bg-transparent outline-none border-none leading-snug ${
                    interactive
                      ? 'pointer-events-auto cursor-text focus:bg-black/[0.04] rounded'
                      : 'pointer-events-none select-none'
                  }`}
                  style={baseTextStyle}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (element.type === 'habit') {
    const hb = element.habitData!;
    const daysCols = Array.from({ length: hb.daysCount }, (_, i) => i);
    const boxSize = Math.max(20, Math.min(34, Math.round(element.fontSize * 1.45)));

    return (
      <div
        className="w-full h-full flex flex-col overflow-hidden"
        style={{
          backgroundColor: element.bgColor,
          border: `${element.borderWidth}px solid ${element.borderColor}`,
          borderRadius: '8px',
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        <div
          className="px-3.5 py-2 shrink-0 flex items-center justify-between"
          style={{ backgroundColor: element.accentColor, color: '#FFFFFF' }}
        >
          <input
            type="text"
            value={hb.title}
            onChange={(e) =>
              onChange({ habitData: { ...hb, title: e.target.value } })
            }
            onPointerDown={stopDragWhenEditing}
            readOnly={!interactive}
            className={`w-full bg-transparent outline-none border-none font-bold text-white ${
              interactive ? 'pointer-events-auto cursor-text' : 'pointer-events-none select-none'
            }`}
            style={{
              fontFamily: element.fontFamily,
              fontSize: `${Math.round(element.fontSize * 1.2)}px`,
              fontStyle: element.fontStyle,
            }}
          />
        </div>

        <div className="flex-1 flex flex-col p-2.5 overflow-hidden">
          <div
            className="flex items-center pb-1.5 mb-1 border-b"
            style={{ borderColor: hexToRgba(element.borderColor, 0.3) }}
          >
            <div
              className="flex-1 font-semibold opacity-75"
              style={{
                color: element.fontColor,
                fontFamily: element.fontFamily,
                fontSize: `${Math.max(11, Math.round(element.fontSize * 0.85))}px`,
              }}
            >
              Abitudine
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {daysCols.map((d) => (
                <div
                  key={d}
                  className="text-center font-bold tabular-nums opacity-80"
                  style={{
                    width: `${boxSize}px`,
                    color: element.fontColor,
                    fontFamily: element.fontFamily,
                    fontSize: `${Math.max(11, Math.round(element.fontSize * 0.85))}px`,
                  }}
                >
                  {hb.daysCount === 7 ? ['L', 'M', 'M', 'G', 'V', 'S', 'D'][d] : d + 1}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col flex-1 justify-around">
            {hb.habits.map((row) => (
              <div key={row.id} className="flex items-center gap-2 py-0.5">
                <input
                  type="text"
                  value={row.name}
                  onChange={(e) =>
                    onChange({
                      habitData: {
                        ...hb,
                        habits: hb.habits.map((r) =>
                          r.id === row.id ? { ...r, name: e.target.value } : r
                        ),
                      },
                    })
                  }
                  onPointerDown={stopDragWhenEditing}
                  readOnly={!interactive}
                  className={`flex-1 min-w-0 bg-transparent outline-none border-none ${
                    interactive
                      ? 'pointer-events-auto cursor-text focus:bg-black/[0.04] rounded'
                      : 'pointer-events-none select-none'
                  }`}
                  style={baseTextStyle}
                />
                <div className="flex items-center gap-1.5 shrink-0">
                  {daysCols.map((d) => {
                    const checked = Boolean(row.checks[d]);
                    return (
                      <button
                        key={d}
                        type="button"
                        onPointerDown={stopDragWhenEditing}
                        onClick={() => {
                          if (!interactive) return;
                          const nextChecks = [...row.checks];
                          nextChecks[d] = !nextChecks[d];
                          onChange({
                            habitData: {
                              ...hb,
                              habits: hb.habits.map((r) =>
                                r.id === row.id ? { ...r, checks: nextChecks } : r
                              ),
                            },
                          });
                        }}
                        className={`rounded border flex items-center justify-center transition-colors ${
                          interactive ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
                        }`}
                        style={{
                          width: `${boxSize}px`,
                          height: `${boxSize}px`,
                          borderColor: element.accentColor,
                          backgroundColor: checked ? element.accentColor : 'transparent',
                          color: '#FFFFFF',
                        }}
                      >
                        {checked && (
                          <span
                            className="font-bold"
                            style={{ fontSize: `${Math.max(12, Math.round(boxSize * 0.55))}px` }}
                          >
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (element.type === 'todo') {
    const td = element.todoData!;

    const bulletSize = Math.max(15, Math.min(28, Math.round(element.fontSize * 0.78)));
    const renderBullet = (checked: boolean) => {
      const color = element.accentColor;
      const fill = checked ? color : 'none';
      const sizeStyle = { width: `${bulletSize}px`, height: `${bulletSize}px`, color, fill };
      if (td.checkStyle === 'circle') {
        return <Circle className="shrink-0" style={sizeStyle} />;
      }
      if (td.checkStyle === 'heart') {
        return <Heart className="shrink-0" style={sizeStyle} />;
      }
      if (td.checkStyle === 'star') {
        return <Star className="shrink-0" style={sizeStyle} />;
      }
      return (
        <Square
          className="shrink-0"
          style={{
            width: `${bulletSize}px`,
            height: `${bulletSize}px`,
            color,
            fill: checked ? hexToRgba(color, 0.22) : 'none',
          }}
        />
      );
    };

    return (
      <div
        className="w-full h-full flex flex-col overflow-hidden"
        style={{
          backgroundColor: element.bgColor,
          border: `${element.borderWidth}px solid ${element.borderColor}`,
          borderRadius: '8px',
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        <div
          className="px-3.5 py-2 shrink-0 border-b"
          style={{
            borderColor: hexToRgba(element.borderColor, 0.45),
            backgroundColor: element.headerBgColor ?? element.accentColor,
          }}
        >
          <input
            type="text"
            value={td.title}
            onChange={(e) =>
              onChange({ todoData: { ...td, title: e.target.value } })
            }
            onPointerDown={stopDragWhenEditing}
            readOnly={!interactive}
            className={`w-full bg-transparent outline-none border-none font-bold ${
              interactive ? 'pointer-events-auto cursor-text' : 'pointer-events-none select-none'
            }`}
            style={{
              fontFamily: element.fontFamily,
              fontSize: `${Math.round(element.fontSize * 1.15)}px`,
              fontStyle: element.fontStyle,
              textAlign: element.textAlign,
              color: element.headerTextColor ?? '#FFFFFF',
            }}
          />
        </div>

        <div className="flex-1 flex flex-col justify-start gap-1.5 p-3 overflow-hidden">
          {td.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2 pb-1 border-b"
              style={{ borderColor: hexToRgba(element.borderColor, 0.2) }}
            >
              <button
                type="button"
                onPointerDown={stopDragWhenEditing}
                onClick={() => {
                  if (!interactive) return;
                  onChange({
                    todoData: {
                      ...td,
                      items: td.items.map((i) =>
                        i.id === item.id ? { ...i, checked: !i.checked } : i
                      ),
                    },
                  });
                }}
                className={interactive ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'}
              >
                {renderBullet(item.checked)}
              </button>
              <input
                type="text"
                value={item.text}
                onChange={(e) =>
                  onChange({
                    todoData: {
                      ...td,
                      items: td.items.map((i) =>
                        i.id === item.id ? { ...i, text: e.target.value } : i
                      ),
                    },
                  })
                }
                onPointerDown={stopDragWhenEditing}
                readOnly={!interactive}
                className={`flex-1 min-w-0 bg-transparent outline-none border-none leading-snug ${
                  item.checked ? 'line-through opacity-60' : ''
                } ${interactive ? 'pointer-events-auto cursor-text focus:bg-black/[0.04] rounded' : 'pointer-events-none select-none'}`}
                style={baseTextStyle}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (element.type === 'notebook-box') {
    const nb = element.notebookBoxData!;
    const bgLum = getLuminance(element.bgColor);
    const borderLum = getLuminance(element.borderColor);
    const lineHex =
      Math.abs(bgLum - borderLum) < 0.18
        ? isDarkColor(element.bgColor)
          ? '#94A3B8'
          : '#64748B'
        : element.borderColor;
    const pColor = hexToRgba(lineHex, 0.52);
    const step = 26;
    const lineW = 1.5;
    let bgImage = 'none';
    let bgSize = 'auto';
    if (nb.pattern === 'lined') {
      bgImage = `linear-gradient(to bottom, transparent 0, transparent ${step - lineW}px, ${pColor} ${step - lineW}px, ${pColor} ${step}px)`;
      bgSize = `100% ${step}px`;
    } else if (nb.pattern === 'grid') {
      bgImage = `linear-gradient(to right, ${pColor} 0, ${pColor} ${lineW}px, transparent ${lineW}px), linear-gradient(to bottom, ${pColor} 0, ${pColor} ${lineW}px, transparent ${lineW}px)`;
      bgSize = `${step}px ${step}px`;
    } else if (nb.pattern === 'dots') {
      bgImage = `radial-gradient(circle, ${hexToRgba(lineHex, 0.65)} 1.6px, transparent 1.9px)`;
      bgSize = `${step}px ${step}px`;
    }

    return (
      <div
        className="w-full h-full flex flex-col overflow-hidden"
        style={{
          backgroundColor: element.bgColor,
          border: `${element.borderWidth}px solid ${element.borderColor}`,
          borderRadius: '8px',
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onStartEdit();
        }}
      >
        <div
          className="px-3.5 py-2 shrink-0 flex items-center justify-between"
          style={{
            backgroundColor: element.headerBgColor ?? element.accentColor,
            borderBottom: `1.5px solid ${element.borderColor}`,
          }}
        >
          <input
            type="text"
            value={nb.title}
            onChange={(e) =>
              onChange({ notebookBoxData: { ...nb, title: e.target.value } })
            }
            onPointerDown={stopDragWhenEditing}
            readOnly={!interactive}
            className={`w-full bg-transparent outline-none border-none font-bold ${
              interactive ? 'pointer-events-auto cursor-text' : 'pointer-events-none select-none'
            }`}
            style={{
              fontFamily: element.fontFamily,
              fontSize: `${Math.round(element.fontSize * 1.15)}px`,
              fontStyle: element.fontStyle,
              textAlign: element.textAlign,
              color: element.headerTextColor ?? '#FFFFFF',
            }}
          />
        </div>
        <div
          className="flex-1 p-3 overflow-hidden"
          style={{ backgroundImage: bgImage, backgroundSize: bgSize }}
        >
          <textarea
            value={nb.text}
            onChange={(e) =>
              onChange({ notebookBoxData: { ...nb, text: e.target.value } })
            }
            onPointerDown={stopDragWhenEditing}
            readOnly={!interactive}
            className={`w-full h-full resize-none bg-transparent outline-none border-none overflow-hidden ${
              interactive ? 'pointer-events-auto cursor-text focus:bg-black/[0.04] rounded' : 'pointer-events-none select-none'
            }`}
            style={{
              ...baseTextStyle,
              lineHeight: nb.pattern === 'lined' ? `${step}px` : '1.45',
            }}
          />
        </div>
      </div>
    );
  }

  return null;
};
