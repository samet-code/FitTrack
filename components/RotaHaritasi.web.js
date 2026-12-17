import React from 'react';
import { Kart, Yazi } from './UI';
import { COLORS } from '../constants/theme';

export default function RotaHaritasi({ route = [] }) {
  return (
    <Kart style={{ backgroundColor: COLORS.blue }}>
      <Yazi bold>GPS rotası</Yazi>
      <Yazi>
        {route.length
          ? `${route.length} konum noktası kaydedildi. Harita yalnızca mobil uygulamada görüntülenir.`
          : 'Henüz konum verisi alınmadı. Harita ve GPS takibi mobil uygulamada kullanılabilir.'}
      </Yazi>
    </Kart>
  );
}
