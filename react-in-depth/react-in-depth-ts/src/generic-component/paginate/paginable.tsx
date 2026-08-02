import { type FC, useState } from "react";
import "./paginable.css";

const PER_PAGE = 4;
interface PaginableItemProps<T> {
    item: T;
    index: number;
}

interface PaginableProps<T> {
    items: T[];
    Renderer: FC<PaginableItemProps<T>>;
    className?: string;
}

export function Paginable<T>({items, Renderer, className}: PaginableProps<T>) {
    const [currentPage, setCurrentPage] = useState(0);

    const startOffset = currentPage * PER_PAGE;
    const endOffset = (currentPage + 1) * PER_PAGE;

    const subset = items.slice(startOffset, endOffset);
    const numPages = Math.ceil(items.length / PER_PAGE);
    const pages = Array.from(Array(numPages)).map((key, val) => val);

    return (
        <section className={className}>
            {subset.map((item, index) => (
                <Renderer key={index} item={item} index={index + startOffset} />
            ))}
            {numPages > 1 && (
                <ol className="pagination">
                    {pages.map((page) => (
                        <li className="pagination_item" key={page}>
                            {page === currentPage ? (page + 1) : (<button className="pagination_link" onClick={() => setCurrentPage(page)}>{page + 1}</button>)}
                        </li>
                    ))}
                </ol>
            )}
        </section>
    )
}
