# TriangleGenerator
​TypeScriptを使用して、左寄せ・右寄せの直角三角形、逆三角形、ピラミッド、中抜きピラミッドなど、さまざまな形態のアスタリスク図形（デフォルトは *）を文字列として生成するクラスライブラリ／サンプルプログラムです。
​特徴
​7種類の図形に対応：左寄せ直角三角形、右寄せ直角三角形、逆直角三角形（左・右）、ピラミッド、逆ピラミッド、中抜きピラミッドを生成できます。
​出力の再利用性：各メソッドが改行区切りの string を返すため、コンソール表示だけでなく、Web表示（<pre> 要素など）やファイル出力にもそのまま利用できます。
​描画文字のカスタマイズ可能：コンストラクタ引数で * 以外の文字（#、+ など）を指定できます。
​動作環境・前提
​TypeScript（String.prototype.repeat を使用）
​実行環境の例：Node.js + ts-node / tsx、または tsc でコンパイルした JavaScript
​使い方
​1. ファイル配置
​前の回答のコードを triangles.ts として保存します。
​2. 実行方法の例
​tsx を使う場合
npx tsx triangles.ts
tsc でコンパイルして Node.js で実行する場合
npx tsc triangles.ts --target ES2018 --module commonjs
node triangles.js
3. 基本的な利用例
const generator = new TriangleGenerator("*"); // 省略時は "*"
console.log(generator.pyramid(5));

// 別の文字を使う例
const hashGenerator = new TriangleGenerator("#");
console.log(hashGenerator.leftAligned(4));
API リファレンス（TriangleGenerator）
​constructor(char: string = "*")
​図形の描画に使う文字を指定してインスタンスを初期化します。
​メソッド一覧（すべて height: number を受け取り string を返します）
メソッド名 説明 出力イメージ（height = 3 の例）
leftAligned(height) 左寄せの直角三角形 *
**
***
rightAligned(height) 右寄せの直角三角形 
  *
 **
***
invertedLeft(height) 左寄せの逆直角三角形 
***
**
*
invertedRight(height) 右寄せの逆直角三角形 
***
 **
  *
pyramid(height) ピラミッド（二等辺三角形） 
  *
 ***
*****
invertedPyramid(height) 逆ピラミッド 
*****
 ***
  *
hollowPyramid(height) 枠線のみのピラミッド 
  *
 * *
*****
補足・改善のヒント
​height に 0 や負の数を渡した場合のバリデーション（エラー送出や空文字返却）を追加すると、ライブラリとしてより安全になります。
​ひし形や砂時計などのパターンを追加したい場合は、pyramid と invertedPyramid の行配列を組み合わせることで拡張できます。
