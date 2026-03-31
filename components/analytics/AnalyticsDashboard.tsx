import React, { useMemo } from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import Svg, { Line, Polyline, Rect, Circle } from 'react-native-svg';

import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Colors, surfaceCardClass } from '@/constants/theme';
import type { Account, Transaction } from '@/data/types';
import {
  buildAccountBalanceRows,
  buildDailyDepositsWithdrawals,
  buildNetFlowSeries,
  CHART_COLORS,
} from '@/utils/analytics';

type Props = {
  accounts: Account[];
  transactions: Transaction[];
};

const GROUP_CHART_H = 160;
const LINE_CHART_H = 150;

function formatMoney(n: number, currency?: string) {
  const s = Math.round(n).toLocaleString('es-ES');
  return currency ? `${s} ${currency}` : s;
}

export function AnalyticsDashboard({ accounts, transactions }: Props) {
  const { width: windowWidth } = useWindowDimensions();
  const chartW = Math.min(windowWidth - 56, 360);

  const accountRows = useMemo(
    () => buildAccountBalanceRows(accounts),
    [accounts]
  );
  const dailyRows = useMemo(
    () => buildDailyDepositsWithdrawals(transactions),
    [transactions]
  );
  const netSeries = useMemo(() => buildNetFlowSeries(dailyRows), [dailyRows]);

  const barGroupModel = useMemo(() => {
    if (dailyRows.length === 0) return null;
    const maxVal = Math.max(
      ...dailyRows.flatMap((d) => [d.depositos, d.retiros]),
      1
    );
    const n = dailyRows.length;
    const colW = 54;
    const totalW = Math.max(chartW, n * colW);
    const slot = colW;
    const barW = Math.max(6, slot * 0.3);
    const gap = 4;
    return { maxVal, n, slot, barW, gap, totalW };
  }, [dailyRows, chartW]);

  const lineModel = useMemo(() => {
    if (netSeries.length === 0) return null;
    const nets = netSeries.map((p) => p.net);
    const minN = Math.min(...nets, 0);
    const maxN = Math.max(...nets, 0);
    const range = maxN - minN || 1;
    const padY = 12;
    const padX = 10;
    const labelSlot = 56;
    const lineTotalW = Math.max(chartW, netSeries.length * labelSlot);
    const innerW = lineTotalW - padX * 2;
    const innerH = LINE_CHART_H - padY * 2;
    const points = netSeries.map((p, i) => {
      const x =
        padX +
        innerW * (netSeries.length === 1 ? 0.5 : i / (netSeries.length - 1));
      const y = padY + innerH - ((p.net - minN) / range) * innerH;
      return `${x},${y}`;
    });
    const zeroY = padY + innerH - ((0 - minN) / range) * innerH;
    return {
      points: points.join(' '),
      zeroY,
      padX,
      lineTotalW,
      innerW,
      minN,
      maxN,
    };
  }, [netSeries, chartW]);

  return (
    <ScrollView
      className="flex-1"
      contentContainerClassName="gap-6 pb-28"
      showsVerticalScrollIndicator={false}>
      <Text size="3xl" bold style={{ color: Colors.primary }}>
        Analíticas
      </Text>
      <Text size="sm" className="text-typography-400">
        Resumen de saldos y movimientos con tus datos actuales.
      </Text>

      {/* 1 — Saldo por cuenta */}
      <Box className={surfaceCardClass}>
        <Text size="lg" bold style={{ color: Colors.primary }} className="mb-1">
          Saldo por cuenta
        </Text>
        <Text size="xs" className="mb-4 text-typography-500">
          Monto total disponible en cada producto (cada divisa en su escala).
        </Text>
        <Box className="gap-4">
          {accountRows.map((row) => (
            <Box key={row.id}>
              <Box className="mb-1 flex flex-row flex-wrap justify-between gap-2">
                <Text size="sm" className="text-typography-800">
                  {row.label}
                </Text>
                <Text size="sm" bold className="tabular-nums text-typography-950">
                  {formatMoney(row.balance, row.currency)}
                </Text>
              </Box>
              <Box className="h-3 overflow-hidden rounded-full bg-outline-200">
                <Box
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.max(row.ratio * 100, 4)}%`,
                    backgroundColor: row.color,
                  }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* 2 — Depósitos y retiros por fecha */}
      <Box className={surfaceCardClass}>
        <Text size="lg" bold style={{ color: Colors.primary }} className="mb-1">
          Depósitos y retiros por día
        </Text>
        <Text size="xs" className="mb-4 text-typography-500">
          Montos sumados por fecha (zona horaria del dato ISO).
        </Text>
        {barGroupModel && dailyRows.length > 0 ? (
          <>
            <Box className="mb-2 flex flex-row flex-wrap gap-4">
              <Box className="flex flex-row items-center gap-2">
                <Box className="h-3 w-3 rounded-sm" style={{ backgroundColor: CHART_COLORS.deposito }} />
                <Text size="xs" className="text-typography-600">
                  Depósitos
                </Text>
              </Box>
              <Box className="flex flex-row items-center gap-2">
                <Box className="h-3 w-3 rounded-sm" style={{ backgroundColor: CHART_COLORS.retiro }} />
                <Text size="xs" className="text-typography-600">
                  Retiros
                </Text>
              </Box>
            </Box>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <Box style={{ width: barGroupModel.totalW }}>
                <Svg width={barGroupModel.totalW} height={GROUP_CHART_H}>
                  {dailyRows.map((d, i) => {
                    const { maxVal, slot, barW, gap } = barGroupModel;
                    const cx = i * slot + slot / 2;
                    const hDep = (d.depositos / maxVal) * (GROUP_CHART_H - 44);
                    const hRet = (d.retiros / maxVal) * (GROUP_CHART_H - 44);
                    const baseY = GROUP_CHART_H - 28;
                    return (
                      <React.Fragment key={d.dateKey}>
                        <Rect
                          x={cx - barW - gap / 2}
                          y={baseY - hDep}
                          width={barW}
                          height={Math.max(hDep, 0)}
                          rx={4}
                          fill={CHART_COLORS.deposito}
                        />
                        <Rect
                          x={cx + gap / 2}
                          y={baseY - hRet}
                          width={barW}
                          height={Math.max(hRet, 0)}
                          rx={4}
                          fill={CHART_COLORS.retiro}
                        />
                      </React.Fragment>
                    );
                  })}
                </Svg>
                <Box className="mt-1 flex flex-row">
                  {dailyRows.map((d) => (
                    <Box
                      key={d.dateKey}
                      className="items-center"
                      style={{ width: barGroupModel.slot }}>
                      <Text size="2xs" className="text-center text-typography-500">
                        {d.label}
                      </Text>
                    </Box>
                  ))}
                </Box>
              </Box>
            </ScrollView>
          </>
        ) : (
          <Text size="sm" className="text-typography-500">
            No hay movimientos agrupables por fecha.
          </Text>
        )}
      </Box>

      {/* 3 — Flujo neto diario */}
      <Box className={surfaceCardClass}>
        <Text size="lg" bold style={{ color: Colors.primary }} className="mb-1">
          Flujo neto por día
        </Text>
        <Text size="xs" className="mb-4 text-typography-500">
          Depósitos menos retiros: arriba entradas netas, abajo salidas netas.
        </Text>
        {lineModel && netSeries.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Box style={{ width: lineModel.lineTotalW }}>
              <Svg width={lineModel.lineTotalW} height={LINE_CHART_H}>
                <Line
                  x1={lineModel.padX}
                  x2={lineModel.lineTotalW - lineModel.padX}
                  y1={lineModel.zeroY}
                  y2={lineModel.zeroY}
                  stroke={CHART_COLORS.grid}
                  strokeWidth={1}
                />
                <Polyline
                  points={lineModel.points}
                  fill="none"
                  stroke={CHART_COLORS.line}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {netSeries.map((p, i) => {
                  const pts = lineModel.points.split(' ');
                  const [x, y] = pts[i]?.split(',').map(Number) ?? [0, 0];
                  if (Number.isNaN(x)) return null;
                  return (
                    <Circle key={`pt-${i}`} cx={x} cy={y} r={4} fill={Colors.primary} />
                  );
                })}
              </Svg>
              <Box className="mt-2 flex flex-row px-1">
                {netSeries.map((p, idx) => (
                  <Box
                    key={`${p.label}-${idx}`}
                    className="items-center"
                    style={{ width: 56 }}>
                    <Text size="2xs" className="text-typography-500">
                      {p.label}
                    </Text>
                    <Text
                      size="xs"
                      bold
                      className={
                        p.net >= 0 ? 'text-success-600' : 'text-error-500'
                      }>
                      {p.net >= 0 ? '+' : ''}
                      {p.net.toLocaleString('es-ES')}
                    </Text>
                  </Box>
                ))}
              </Box>
            </Box>
          </ScrollView>
        ) : (
          <Text size="sm" className="text-typography-500">
            Sin datos para la tendencia.
          </Text>
        )}
      </Box>
    </ScrollView>
  );
}
