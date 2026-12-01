contenidoEntrada = `
<article class="blog-entry" id="matrices-2">
  <header>
    <h2>Matrices II: Determinantes, Regla de Sarrus y Cofactores</h2>
    <p class="meta">Unidad III: Álgebra Lineal · Tema 2</p>
  </header>

  <section>
    <h3>1. ¿Qué es un determinante?</h3>
    <p>El <strong>determinante</strong> es un número escalar único que se calcula únicamente a partir de una <strong>matriz cuadrada</strong> y se denota como <strong>det(A)</strong> o <strong>|A|</strong>.</p>
    <ul>
      <li>Las barras <code>| |</code> no significan valor absoluto: un determinante puede ser negativo, positivo o cero.</li>
      <li><strong>Criterio de invertibilidad:</strong> Si <code>det(A) ≠ 0</code>, la matriz tiene inversa. Si <code>det(A) = 0</code>, no tiene inversa.</li>
      <li><strong>Interpretación geométrica:</strong> Mide cómo se escala el área o volumen al aplicar una transformación lineal (si es negativo voltea la figura como espejo; si es 0 la aplasta en una línea o punto).</li>
    </ul>
  </section>

  <section>
    <h3>2. Determinante de 2 × 2</h3>
    <p>Se calcula restando el producto de la diagonal secundaria al producto de la diagonal principal:</p>
    <div class="math-block">
      <table class="matrix det">
        <tr><td>a</td><td>b</td></tr>
        <tr><td>c</td><td>d</td></tr>
      </table>
      <span>= ad - bc</span>
    </div>
    <p><strong>Ejemplo:</strong> Para <code>[[3, 2], [1, 4]]</code> → det(A) = (3)(4) - (2)(1) = 12 - 2 = <strong>10</strong>.</p>
  </section>

  <section>
    <h3>3. Determinante de 3 × 3: Regla de Sarrus</h3>
    <p>Método exclusivo para matrices de <strong>3 × 3</strong> (no funciona para 4 × 4 ni mayores):</p>
    <ol>
      <li>Copia los dos primeros renglones debajo del tercer renglón.</li>
      <li>Suma los productos de las 3 diagonales que bajan (↘).</li>
      <li>Suma los productos de las 3 diagonales que suben (↗).</li>
      <li>Resta el total de las que suben al total de las que bajan: <code>det(A) = (Bajan) - (Suben)</code>.</li>
    </ol>

    <div class="math-block">
      <span>det(A) = (aei + dhc + gbf) - (gec + ahf + dbi)</span>
    </div>

    <p><strong>Ejemplo:</strong></p>
    <div class="math-block">
      <span>A =</span>
      <table class="matrix">
        <tr><td>2</td><td>-1</td><td>3</td></tr>
        <tr><td>1</td><td>4</td><td>-2</td></tr>
        <tr><td>0</td><td>5</td><td>1</td></tr>
      </table>
    </div>
    <ul>
      <li><strong>Diagonales que bajan:</strong> (2)(4)(1) + (1)(5)(3) + (0)(-1)(-2) = 8 + 15 + 0 = <strong>23</strong></li>
      <li><strong>Diagonales que suben:</strong> (0)(4)(3) + (2)(5)(-2) + (1)(-1)(1) = 0 - 20 - 1 = <strong>-21</strong></li>
      <li><strong>Resultado:</strong> det(A) = 23 - (-21) = 23 + 21 = <strong>44</strong></li>
    </ul>
  </section>

  <section>
    <h3>4. Método de Cofactores (Matrices n × n)</h3>
    <p>Sirve para matrices cuadradas de cualquier tamaño (3 × 3, 4 × 4, etc.). Consiste en elegir un renglón o columna (de preferencia el que tenga <strong>más ceros</strong> para ahorrar cálculos) y sumar cada elemento multiplicado por su cofactor:</p>
    <ul>
      <li><strong>Menor (M<sub>ij</sub>):</strong> El determinante que queda al tachar el renglón <em>i</em> y la columna <em>j</em>.</li>
      <li><strong>Cofactor (C<sub>ij</sub>):</strong> Es el menor afectado por el signo de su posición: <strong>C<sub>ij</sub> = (-1)<sup>i+j</sup> · M<sub>ij</sub></strong>.</li>
    </ul>

    <div class="math-block">
      <span>Tablero de signos:</span>
      <table class="matrix">
        <tr><td>+</td><td>-</td><td>+</td></tr>
        <tr><td>-</td><td>+</td><td>-</td></tr>
        <tr><td>+</td><td>-</td><td>+</td></tr>
      </table>
    </div>

    <p><strong>Fórmula general (desarrollando por el renglón <em>i</em>):</strong></p>
    <p><code>det(A) = a<sub>i1</sub>C<sub>i1</sub> + a<sub>i2</sub>C<sub>i2</sub> + ... + a<sub>in</sub>C<sub>in</sub></code></p>
  </section>

  <section>
    <h3>5. Propiedades útiles de los determinantes</h3>
    <table>
      <thead>
        <tr>
          <th>Si la matriz...</th>
          <th>Entonces det(A)...</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Tiene un renglón o columna de ceros</td>
          <td>Es igual a <strong>0</strong></td>
        </tr>
        <tr>
          <td>Tiene dos renglones iguales o proporcionales</td>
          <td>Es igual a <strong>0</strong></td>
        </tr>
        <tr>
          <td>Es triangular o diagonal</td>
          <td>Es el <strong>producto de su diagonal principal</strong></td>
        </tr>
        <tr>
          <td>Intercambias dos renglones</td>
          <td><strong>Cambia de signo</strong></td>
        </tr>
        <tr>
          <td>Multiplicas un renglón por <em>k</em></td>
          <td><strong>Se multiplica por <em>k</em></strong></td>
        </tr>
        <tr>
          <td>Se transpone (A<sup>T</sup>)</td>
          <td><strong>No cambia:</strong> det(A<sup>T</sup>) = det(A)</td>
        </tr>
      </tbody>
    </table>
  </section>
</article>`;

