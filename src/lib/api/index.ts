import { ZaraSearcher } from "./zara"
import { BershkaSearcher } from "./bershka"
import { StradivariusSearcher } from "./stradivarius"
import { PullAndBearSearcher } from "./pullandbear"
import type { Searcher } from "./types"
import type { Brand } from "../scrapers/types"

const searchers: Record<Brand, Searcher> = {
    'Zara': new ZaraSearcher(),
    'Bershka': new BershkaSearcher(),
    'Stradivarius': new StradivariusSearcher(),
    'Pull&Bear': new PullAndBearSearcher()
}

export function getSearcher(brand: Brand): Searcher {
    return searchers[brand]
}

export function getAllSearchersExcept(brand: Brand): Searcher[] {
    return Object.entries(searchers)
        .filter(([key]) => key !== brand)
        .map(([_, searcher]) => searcher)
}
