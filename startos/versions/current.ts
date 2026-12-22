import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.10.4:1',
  releaseNotes: {
    en_US:
      'Replaced by Kilowallet, which includes Kilojoin with multirelay; this app gets no more updates. Kilojoin itself is unchanged (0.10.3) and keeps working: multirelay wallets always announce their pools on relay.kilombino.com too, so you still meet them there. To move: install Kilowallet from this store and import the same words.',
    es_ES:
      'Sustituido por Kilowallet, que incluye Kilojoin multirrelay; esta app ya no recibe novedades. Kilojoin no cambia (0.10.3) y sigue funcionando: las wallets multirrelay siempre anuncian sus pools también en relay.kilombino.com, así que te sigues encontrando con ellas. Para pasarte: instala Kilowallet desde esta tienda e importa las mismas palabras.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
