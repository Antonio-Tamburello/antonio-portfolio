import { ButtonLink, ChipList, Eyebrow, Tile, TileCta } from '@/components/site/bento';
import { Accented } from '@/components/site/accented';
import type { Profile } from '@/content/schemas';
import type { LucideIcon } from 'lucide-react';

type AiWork = Profile['aiWork'][number];

/**
 * A card of the "AI in production" section. Cards sit side by side and share the rows of
 * their parent grid (CSS subgrid), so the tags and the call to action line up across cards
 * whatever the length of each description. The parent must be a grid (see page.tsx).
 *
 * In the description, text between [[ and ]] is drawn in the theme colour. With `cta` the
 * whole card is a link; otherwise an optional `url` button.
 */
export function AiWorkCard({ item, Icon }: { item: AiWork; Icon: LucideIcon }) {
  return (
    <Tile href={item.cta?.href} className="row-span-3 grid grid-rows-subgrid gap-4">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <span className="flex size-12 items-center justify-center rounded-[14px] bg-chip">
            <Icon className="size-[22px]" aria-hidden />
          </span>
          {item.context && (
            <Eyebrow className="text-right text-muted-foreground opacity-100">
              {item.context}
            </Eyebrow>
          )}
        </div>
        <h3 className="text-[23px] font-semibold">{item.title}</h3>
        <p className="leading-relaxed text-muted-foreground">
          <Accented text={item.description} />
        </p>
      </div>

      <ChipList items={item.tags} className="self-end" />

      {item.cta ? (
        <TileCta className="pt-0">{item.cta.label}</TileCta>
      ) : item.url ? (
        <ButtonLink href={item.url} className="self-start">
          See it ↗
        </ButtonLink>
      ) : (
        <span />
      )}
    </Tile>
  );
}
