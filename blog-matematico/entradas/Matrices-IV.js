contenidoEntrada = `
<article class="blog-entry" id="matrices-4">
  <header>
    <h2>Matrices IV: Matriz Inversa (n × n), Regla de Cramer, Ecuaciones Cuadráticas y Matriciales</h2>
    <p class="meta">Unidad III: Álgebra Lineal · Tema 4</p>
  </header>

  <section>
    <h3>1. Matriz inversa (n × n) con Gauss-Jordan</h3>
    <p>Para calcular la inversa <strong>A<sup>-1</sup></strong> de una matriz cuadrada de orden <strong>3 × 3</strong> o superior (siempre que <strong>det(A) ≠ 0</strong>), se construye una matriz aumentada colocando la matriz identidad a la derecha: <strong>[A | I]</strong>.</p>
    <p>Se aplican operaciones elementales de renglón (Gauss-Jordan) hasta transformar el lado izquierdo en la matriz identidad <strong>I</strong>. La matriz resultante en el lado derecho será <strong>A<sup>-1</sup></strong>:</p>

    <div class="math-block">
      <table class="matrix">
        <tr><td>1</td><td>2</td><td>3</td><td class="aug">1</td><td>0</td><td>0</td></tr>
        <tr><td>0</td><td>1</td><td>4</td><td class="aug">0</td><td>1</td><td>0</td></tr>
        <tr><td>5</td><td>6</td><td>0</td><td class="aug">0</td><td>0</td><td>1</td></tr>
      </table>
      <span>→</span>
      <table class="matrix">
        <tr><td>1</td><td>0</td><td>0</td><td class="aug">-24</td><td>18</td><td>5</td></tr>
        <tr><td>0</td><td>1</td><td>0</td><td class="aug">20</td><td>-15</td><td>-4</td></tr>
        <tr><td>0</td><td>0</td><td>1</td><td class="aug">-5</td><td>4</td><td>1</td></tr>
      </table>
    </div>
    <p><em>Ventaja: Calcular A<sup>-1</sup> requiere trabajo una sola vez; después, resolver el sistema para cualquier vector de constantes B se reduce a una simple multiplicación matricial.</em></p>
  </section>

  <section>
    <h3>2. Ecuaciones matriciales (Método de la matriz inversa)</h3>
    <p>Un sistema de ecuaciones lineales se expresa como la ecuación matricial <strong>A · X = B</strong>, donde <strong>A</strong> es la matriz de coeficientes, <strong>X</strong> el vector de incógnitas y <strong>B</strong> el vector de constantes. Para despejar <strong>X</strong>, se multiplica por la izquierda por <strong>A<sup>-1</sup></strong>:</p>

    <div class="math-block">
      <span>A · X = B &nbsp;→&nbsp; A<sup>-1</sup> · A · X = A<sup>-1</sup> · B &nbsp;→&nbsp; <strong>X = A<sup>-1</sup> · B</strong></span>
    </div>
    <p><strong>Cuidado:</strong> El orden importa; siempre debe multiplicarse <strong>A<sup>-1</sup> · B</strong> (nunca B · A<sup>-1</sup>).</p>

    <p><strong>Ejemplo (2 × 2):</strong> Resolver el sistema <code>3x + 5y = 13</code> y <code>x + 2y = 5</code></p>
    <div class="math-block">
      <span>X =</span>
      <table class="matrix">
        <tr><td>2</td><td>-5</td></tr>
        <tr><td>-1</td><td>3</td></tr>
      </table>
      <span>·</span>
      <table class="matrix">
        <tr><td>13</td></tr>
        <tr><td>5</td></tr>
      </table>
      <span>=</span>
      <table class="matrix">
        <tr><td>26 - 25</td></tr>
        <tr><td>-13 + 15</td></tr>
      </table>
      <span>=</span>
      <table class="matrix">
        <tr><td>1</td></tr>
        <tr><td>2</td></tr>
      </table>
    </div>
    <p><strong>Resultado:</strong> (x, y) = (1, 2).</p>
  </section>

  <section>
    <h3>3. Regla de Cramer</h3>
    <p>Este método resuelve sistemas cuadrados mediante cocientes de determinantes, siempre que <strong>det(A) ≠ 0</strong>. El denominador siempre es <strong>det(A)</strong>, y el numerador es el determinante de la matriz que resulta al reemplazar la columna de la incógnita buscada por el vector de constantes <strong>B</strong>:</p>

    <div class="math-block">
      <span>x =</span>
      <div class="fraction"><span>det(A<sub>x</sub>)</span><span>det(A)</span></div>
      <span>&nbsp;&nbsp;y =</span>
      <div class="fraction"><span>det(A<sub>y</sub>)</span><span>det(A)</span></div>
      <span>&nbsp;&nbsp;z =</span>
      <div class="fraction"><span>det(A<sub>z</sub>)</span><span>det(A)</span></div>
    </div>

    <p><strong>Ejemplo:</strong> Para <code>2x + 3y = 8</code> y <code>x - y = -1</code>:</p>
    <div class="math-block">
      <span>det(A) =</span>
      <table class="matrix det">
        <tr><td>2</td><td>3</td></tr>
        <tr><td>1</td><td>-1</td></tr>
      </table>
      <span>= -5</span>
      <span>&nbsp;|&nbsp; det(A<sub>x</sub>) =</span>
      <table class="matrix det">
        <tr><td>8</td><td>3</td></tr>
        <tr><td>-1</td><td>-1</td></tr>
      </table>
      <span>= -5</span>
      <span>&nbsp;|&nbsp; det(A<sub>y</sub>) =</span>
      <table class="matrix det">
        <tr><td>2</td><td>8</td></tr>
        <tr><td>1</td><td>-1</td></tr>
      </table>
      <span>= -10</span>
    </div>
    <ul>
      <li><strong>x =</strong> -5 / -5 = <strong>1</strong></li>
      <li><strong>y =</strong> -10 / -5 = <strong>2</strong></li>
    </ul>
  </section>

  <section>
    <h3>4. Ecuaciones cuadráticas</h3>
    <p>Una ecuación cuadrática (de segundo grado) tiene la forma <strong>ax<sup>2</sup> + bx + c = 0</strong> (con <em>a ≠ 0</em>). Existen tres métodos principales para resolverla según su estructura:</p>

    <h4>A) Despeje directo (cuando b = 0)</h4>
    <p>Se despeja <strong>x<sup>2</sup></strong> y se extrae raíz cuadrada recordando considerar ambos signos (<strong>±</strong>):</p>
    <ul>
      <li><code>3x<sup>2</sup> - 75 = 0</code> → <code>x<sup>2</sup> = 25</code> → <strong>x = 5, x = -5</strong></li>
      <li><code>2x<sup>2</sup> + 18 = 0</code> → <code>x<sup>2</sup> = -9</code> → <strong>x = 3i, x = -3i</strong> (soluciones complejas)</li>
    </ul>

    <h4>B) Factorización</h4>
    <p>Se expresa la ecuación como producto de factores igualado a cero y se despeja cada factor:</p>
    <ul>
      <li><strong>Factor común:</strong> <code>2x<sup>2</sup> + 6x = 0</code> → <code>2x(x + 3) = 0</code> → <strong>x = 0, x = -3</strong></li>
      <li><strong>Trinomio x<sup>2</sup> + bx + c:</strong> <code>x<sup>2</sup> - 5x - 14 = 0</code> → <code>(x - 7)(x + 2) = 0</code> → <strong>x = 7, x = -2</strong></li>
    </ul>

    <h4>C) Fórmula general</h4>
    <p>Funciona para cualquier ecuación cuadrática:</p>
    <div class="math-block">
      <span>x =</span>
      <div class="fraction"><span>-b ± √(b<sup>2</sup> - 4ac)</span><span>2a</span></div>
    </div>
    <p>El <strong>discriminante (D = b<sup>2</sup> - 4ac)</strong> determina la naturaleza de las soluciones:</p>
    <table>
      <thead>
        <tr>
          <th>Valor del discriminante (D)</th>
          <th>Tipo y cantidad de soluciones</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>D &gt; 0</strong></td>
          <td>Dos soluciones reales distintas</td>
        </tr>
        <tr>
          <td><strong>D = 0</strong></td>
          <td>Una única solución real (repetida)</td>
        </tr>
        <tr>
          <td><strong>D &lt; 0</strong></td>
          <td>Dos soluciones complejas conjugadas</td>
        </tr>
      </tbody>
    </table>
  </section>

  <section>
    <h3>5. Comparativa: ¿Qué método elegir para sistemas lineales?</h3>
    <table>
      <thead>
        <tr>
          <th>Método</th>
          <th>Ventaja</th>
          <th>Cuándo conviene usarlo</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Gauss</strong></td>
          <td>Pocas operaciones; funciona incluso si det(A) = 0</td>
          <td>Al resolver un sistema a mano rápidamente</td>
        </tr>
        <tr>
          <td><strong>Gauss-Jordan</strong></td>
          <td>La solución se lee de forma directa</td>
          <td>Al programar algoritmos o calcular inversas</td>
        </tr>
        <tr>
          <td><strong>Matriz inversa</strong></td>
          <td>Permite reutilizar A<sup>-1</sup> múltiples veces</td>
          <td>Cuando cambia B pero la matriz A es la misma</td>
        </tr>
        <tr>
          <td><strong>Regla de Cramer</strong></td>
          <td>Permite calcular una sola incógnita aislada</td>
          <td>En sistemas de 2 × 2 o si solo necesitas una variable</td>
        </tr>
      </tbody>
    </table>
  </section>
</article>`;