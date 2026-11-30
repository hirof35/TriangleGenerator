/**
 * 様々な形態のアスタリスク三角形を生成・表示するクラス
 */
class TriangleGenerator {
  private readonly char: string;

  constructor(char: string = "*") {
    this.char = char;
  }

  /**
   * 1. 左寄せの直角三角形
   * *
   * **
   * ***
   */
  public leftAligned(height: number): string {
    const lines: string[] = [];
    for (let i = 1; i <= height; i++) {
      lines.push(this.char.repeat(i));
    }
    return lines.join("\n");
  }

  /**
   * 2. 右寄せの直角三角形
   *   *
   *  **
   * ***
   */
  public rightAligned(height: number): string {
    const lines: string[] = [];
    for (let i = 1; i <= height; i++) {
      const spaces = " ".repeat(height - i);
      const stars = this.char.repeat(i);
      lines.push(spaces + stars);
    }
    return lines.join("\n");
  }

  /**
   * 3. 逆直角三角形（左寄せ）
   * ***
   * **
   * *
   */
  public invertedLeft(height: number): string {
    const lines: string[] = [];
    for (let i = height; i >= 1; i--) {
      lines.push(this.char.repeat(i));
    }
    return lines.join("\n");
  }

  /**
   * 4. 逆直角三角形（右寄せ）
   * ***
   *  **
   *   *
   */
  public invertedRight(height: number): string {
    const lines: string[] = [];
    for (let i = height; i >= 1; i--) {
      const spaces = " ".repeat(height - i);
      const stars = this.char.repeat(i);
      lines.push(spaces + stars);
    }
    return lines.join("\n");
  }

  /**
   * 5. ピラミッド（二等辺三角形）
   *   *
   *  ***
   * *****
   */
  public pyramid(height: number): string {
    const lines: string[] = [];
    for (let i = 1; i <= height; i++) {
      const spaces = " ".repeat(height - i);
      const stars = this.char.repeat(2 * i - 1);
      lines.push(spaces + stars);
    }
    return lines.join("\n");
  }

  /**
   * 6. 逆ピラミッド
   * *****
   *  ***
   *   *
   */
  public invertedPyramid(height: number): string {
    const lines: string[] = [];
    for (let i = height; i >= 1; i--) {
      const spaces = " ".repeat(height - i);
      const stars = this.char.repeat(2 * i - 1);
      lines.push(spaces + stars);
    }
    return lines.join("\n");
  }

  /**
   * 7. 中抜きピラミッド（枠線のみの三角形）
   *    *
   *   * *
   *  *   *
   * *******
   */
  public hollowPyramid(height: number): string {
    const lines: string[] = [];
    for (let i = 1; i <= height; i++) {
      const outerSpaces = " ".repeat(height - i);

      if (i === 1) {
        // 頂点
        lines.push(outerSpaces + this.char);
      } else if (i === height) {
        // 底辺
        lines.push(this.char.repeat(2 * height - 1));
      } else {
        // 中間行（両端のみ文字、内側は空白）
        const innerSpaces = " ".repeat(2 * i - 3);
        lines.push(outerSpaces + this.char + innerSpaces + this.char);
      }
    }
    return lines.join("\n");
  }
}

// --- 実行例 ---
const generator = new TriangleGenerator("*");
const height = 5;

console.log("--- 1. 左寄せ直角三角形 ---");
console.log(generator.leftAligned(height));

console.log("\n--- 2. 右寄せ直角三角形 ---");
console.log(generator.rightAligned(height));

console.log("\n--- 3. 逆直角三角形（左寄せ） ---");
console.log(generator.invertedLeft(height));

console.log("\n--- 4. 逆直角三角形（右寄せ） ---");
console.log(generator.invertedRight(height));

console.log("\n--- 5. ピラミッド ---");
console.log(generator.pyramid(height));

console.log("\n--- 6. 逆ピラミッド ---");
console.log(generator.invertedPyramid(height));

console.log("\n--- 7. 中抜きピラミッド ---");
console.log(generator.hollowPyramid(height));
