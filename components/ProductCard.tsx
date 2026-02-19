"use client";

import React from "react";
import Image from "next/image";
import styles from "./product-card.module.css";

export interface Product {
  id: string | number;
  title: string;
  price: number;
  image?: string; // path in /public or external url
  description?: string;
}

interface Props {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {product.image ? (
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 600px) 100vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <div className={styles.placeholder} aria-hidden />
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{product.title}</h3>
        {product.description ? (
          <p className={styles.description}>{product.description}</p>
        ) : null}

        <div className={styles.footer}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          <button
            type="button"
            className={styles.button}
            onClick={() => onAddToCart?.(product)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
