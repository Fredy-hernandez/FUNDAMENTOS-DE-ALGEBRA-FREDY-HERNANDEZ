contenidoEntrada = `
<article class="blog-entry" id="matrices-3">
  <header>
    <h2>Matrices III: Sistemas de Ecuaciones, Gauss y Gauss-Jordan</h2>
    <p class="meta">Unidad III: Álgebra Lineal · Tema 3</p>
  </header>

  <section>
    <h3>1. Sistemas de ecuaciones lineales y tipos de solución</h3>
    <p>Un sistema de ecuaciones lineales es un conjunto de ecuaciones de primer grado que deben cumplirse simultáneamente. Al resolverlo pueden ocurrir tres escenarios:</p>
    <table>
      <thead>
        <tr>
          <th>Tipo de sistema</th>
          <th>Soluciones</th>
          <th>Cómo se identifica al resolver</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Compatible determinado</strong></td>
          <td>Una única solución</td>
          <td>Se obtienen valores concretos para cada incógnita (det(A) ≠ 0).</td>
        </tr>
        <tr>
          <td><strong>Compatible indeterminado</strong></td>
          <td>Infinitas soluciones</td>
          <td>Aparece un renglón de identidad <code>0 = 0</code>.</td>
        </tr>
        <tr>
          <td><strong>Incompatible</strong></td>
          <td>Ninguna solución</td>
          <td>Aparece un renglón imposible, como <code>0 = 3</code>.</td>
        </tr>
      </tbody>
    </table>
  </section>

  <section>
    <h3>2. Matriz aumentada [A | B]</h3>
    <p>Todo sistema se puede representar en forma matricial como <strong>A · X = B</strong>, donde <strong>A</strong> es la matriz de coeficientes, <strong>X</strong> el vector de incógnitas y <strong>B</strong> el vector de constantes. La <strong>matriz aumentada</strong> une a A y B separadas por una línea vertical:</p>

    <div class="math-block">
      <div>
        x + y + z = 6<br>
        2x - y + z = 3<br>
        x + 2y - z = 2
      </div>
      <span>→</span>
      <table class="matrix">
        <tr><td>1</td><td>1</td><td>1</td><td class="aug">6</td></tr>
        <tr><td>2</td><td>-1</td><td>1</td><td class="aug">3</td></tr>
        <tr><td>1</td><td>2</td><td>-1</td><td class="aug">2</td></tr>
      </table>
    </div>
    <p><em>Tip: Ordena siempre las variables (x, y, z) en todas las ecuaciones y coloca un <strong>0</strong> si alguna incógnita no aparece.</em></p>
  </section>

  <section>
    <h3>3. Operaciones elementales de renglón</h3>
    <p>Son los tres movimientos válidos que transforman la matriz sin alterar la solución del sistema:</p>
    <ol>
      <li><strong>Intercambiar dos renglones:</strong> R<sub>1</sub> ↔ R<sub>2</sub></li>
      <li><strong>Multiplicar un renglón por una constante k ≠ 0:</strong> R<sub>2</sub> → (1/3)R<sub>2</sub></li>
      <li><strong>Sumar a un renglón un múltiplo de otro:</strong> R<sub>2</sub> → R<sub>2</sub> - 2R<sub>1</sub></li>
    </ol>
  </section>

  <section>
    <h3>4. Método de Eliminación de Gauss</h3>
    <p>Consiste en aplicar operaciones elementales para llevar la matriz aumentada a su <strong>forma escalonada</strong> (ceros debajo de la diagonal principal) y luego despejar de abajo hacia arriba mediante <strong>sustitución hacia atrás</strong>.</p>

    <div class="math-block">
      <table class="matrix">
        <tr><td>1</td><td>1</td><td>1</td><td class="aug">6</td></tr>
        <tr><td>2</td><td>-1</td><td>1</td><td class="aug">3</td></tr>
        <tr><td>1</td><td>2</td><td>-1</td><td class="aug">2</td></tr>
      </table>
      <span>→</span>
      <table class="matrix">
        <tr><td>1</td><td>1</td><td>1</td><td class="aug">6</td></tr>
        <tr><td>0</td><td>-3</td><td>-1</td><td class="aug">-9</td></tr>
        <tr><td>0</td><td>0</td><td>-7</td><td class="aug">-21</td></tr>
      </table>
    </div>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
      <li>Renglón 3: -7z = -21 → <strong>z = 3</strong></li>
      <li>Renglón 2: -3y - 3 = -9 → -3y = -6 → <strong>y = 2</strong></li>
      <li>Renglón 1: x + 2 + 3 = 6 → <strong>x = 1</strong></li>
    </ul>
  </section>

  <section>
    <h3>5. Método de Gauss-Jordan</h3>
    <p>Lleva la reducción un paso más allá hasta lograr la <strong>forma escalonada reducida</strong>: convierte cada pivote en <strong>1</strong> y hace ceros tanto <strong>debajo como arriba</strong> de la diagonal principal. De este modo, del lado izquierdo queda la matriz identidad y la solución se lee directamente en la última columna sin sustituir.</p>

    <div class="math-block">
      <table class="matrix">
        <tr><td>1</td><td>1</td><td>1</td><td class="aug">6</td></tr>
        <tr><td>2</td><td>-1</td><td>1</td><td class="aug">3</td></tr>
        <tr><td>1</td><td>2</td><td>-1</td><td class="aug">2</td></tr>
      </table>
      <span>→</span>
      <table class="matrix">
        <tr><td>1</td><td>0</td><td>0</td><td class="aug">1</td></tr>
        <tr><td>0</td><td>1</td><td>0</td><td class="aug">2</td></tr>
        <tr><td>0</td><td>0</td><td>1</td><td class="aug">3</td></tr>
      </table>
    </div>
    <p><strong>Resultado directo:</strong> (x, y, z) = (1, 2, 3).</p>
  </section>
</article>`;

