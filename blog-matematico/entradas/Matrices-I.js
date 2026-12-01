contenidoEntrada = `
<article class="blog-entry" id="matrices-1">
  <header>
    <h2>Matrices I: Definición, Tipos y Operaciones Básicas</h2>
    <p class="meta">Unidad III: Álgebra Lineal · Tema 1</p>
  </header>

  <section>
    <h3>1. ¿Qué es una matriz?</h3>
    <p>Una <strong>matriz</strong> es un arreglo rectangular de números organizados en <strong>m renglones</strong> (filas) y <strong>n columnas</strong>. A su tamaño se le llama <strong>orden</strong> y siempre se escribe como <em>m × n</em> (primero renglones, después columnas).</p>
    <p>Cada elemento se identifica como <strong>a<sub>ij</sub></strong>, donde <em>i</em> es el renglón y <em>j</em> es la columna. Por ejemplo, en una matriz de orden 2 × 3:</p>

    <div class="math-block">
      <span>A =</span>
      <table class="matrix">
        <tr><td>1</td><td>2</td><td>3</td></tr>
        <tr><td>4</td><td>5</td><td>6</td></tr>
      </table>
      <span>→ donde a<sub>23</sub> = 6</span>
    </div>
  </section>

  <section>
    <h3>2. Tipos de matrices</h3>
    
    <h4>Por su forma</h4>
    <ul>
      <li><strong>Matriz renglón (1 × n):</strong> Tiene un solo renglón. Ejemplo: <code>[3, -1, 7]</code>.</li>
      <li><strong>Matriz columna (m × 1):</strong> Tiene una sola columna.</li>
      <li><strong>Matriz cuadrada (n × n):</strong> Mismo número de renglones y columnas. En ella destaca la <strong>diagonal principal</strong> (a<sub>11</sub>, a<sub>22</sub>, a<sub>33</sub>...).</li>
      <li><strong>Matriz rectangular (m × n, con m ≠ n):</strong> Cualquier matriz que no sea cuadrada.</li>
    </ul>

    <h4>Matrices cuadradas especiales</h4>
    <ul>
      <li><strong>Nula:</strong> Todos sus elementos son 0.</li>
      <li><strong>Diagonal:</strong> Todos los elementos fuera de la diagonal principal son 0.</li>
      <li><strong>Escalar:</strong> Matriz diagonal donde todos los números de la diagonal son iguales.</li>
      <li><strong>Identidad (I):</strong> Matriz diagonal con puros <strong>1</strong> en la diagonal principal. Funciona como el "1" neutro en la multiplicación matricial (A · I = I · A = A).</li>
      <li><strong>Triangular superior:</strong> Tiene puros ceros <em>debajo</em> de la diagonal principal.</li>
      <li><strong>Triangular inferior:</strong> Tiene puros ceros <em>arriba</em> de la diagonal principal.</li>
      <li><strong>Simétrica:</strong> La diagonal funciona como espejo, es decir, a<sub>ij</sub> = a<sub>ji</sub> (o A<sup>T</sup> = A).</li>
    </ul>
  </section>

  <section>
    <h3>3. Suma, resta y multiplicación escalar</h3>
    <ul>
      <li><strong>Suma y resta:</strong> Solo se pueden operar matrices del <strong>mismo orden</strong>. Se suma o resta elemento por elemento en la misma posición.</li>
      <li><strong>Multiplicación escalar (k · A):</strong> Consiste en multiplicar cada elemento de la matriz por un número real (escalar) <em>k</em>.</li>
    </ul>

    <div class="math-block">
      <span>3 ·</span>
      <table class="matrix">
        <tr><td>2</td><td>-1</td></tr>
        <tr><td>0</td><td>4</td></tr>
      </table>
      <span>=</span>
      <table class="matrix">
        <tr><td>6</td><td>-3</td></tr>
        <tr><td>0</td><td>12</td></tr>
      </table>
    </div>
  </section>

  <section>
    <h3>4. Multiplicación matricial</h3>
    <p>Para multiplicar <strong>A · B</strong>, el número de <strong>columnas de A debe ser igual al número de renglones de B</strong>. Si A es de orden (m × n) y B es de (n × p), la matriz resultante será de orden (m × p).</p>
    <p>Se multiplica <strong>renglón por columna</strong>: cada elemento c<sub>ij</sub> se obtiene multiplicando término a término el renglón <em>i</em> de A por la columna <em>j</em> de B y sumando los productos. <em>Nota: En matrices el orden sí altera el producto (A · B ≠ B · A).</em></p>

    <div class="math-block">
      <table class="matrix">
        <tr><td>1</td><td>2</td></tr>
        <tr><td>3</td><td>4</td></tr>
      </table>
      <span>·</span>
      <table class="matrix">
        <tr><td>5</td><td>6</td></tr>
        <tr><td>7</td><td>8</td></tr>
      </table>
      <span>=</span>
      <table class="matrix">
        <tr><td>1(5) + 2(7)</td><td>1(6) + 2(8)</td></tr>
        <tr><td>3(5) + 4(7)</td><td>3(6) + 4(8)</td></tr>
      </table>
      <span>=</span>
      <table class="matrix">
        <tr><td>19</td><td>22</td></tr>
        <tr><td>43</td><td>50</td></tr>
      </table>
    </div>
  </section>

  <section>
    <h3>5. Matriz transpuesta (A<sup>T</sup>)</h3>
    <p>La <strong>transpuesta</strong> convierte los renglones en columnas. Si A es de orden m × n, entonces A<sup>T</sup> será de orden n × m.</p>
    <div class="math-block">
      <span>A =</span>
      <table class="matrix">
        <tr><td>1</td><td>2</td><td>3</td></tr>
        <tr><td>4</td><td>5</td><td>6</td></tr>
      </table>
      <span>→ A<sup>T</sup> =</span>
      <table class="matrix">
        <tr><td>1</td><td>4</td></tr>
        <tr><td>2</td><td>5</td></tr>
        <tr><td>3</td><td>6</td></tr>
      </table>
    </div>
  </section>

  <section>
    <h3>6. Matriz inversa (2 × 2)</h3>
    <p>La inversa <strong>A<sup>-1</sup></strong> es aquella matriz cuadrada que cumple <strong>A · A<sup>-1</sup> = I</strong>. Para una matriz de 2 × 2 se calcula intercambiando la diagonal principal, cambiando el signo de la diagonal secundaria y dividiendo entre <em>ad - bc</em>:</p>

    <div class="math-block">
      <span>A<sup>-1</sup> =</span>
      <div class="fraction"><span>1</span><span>ad - bc</span></div>
      <table class="matrix">
        <tr><td>d</td><td>-b</td></tr>
        <tr><td>-c</td><td>a</td></tr>
      </table>
    </div>
    <p><strong>Condición:</strong> Si <em>ad - bc = 0</em>, la matriz <strong>no tiene inversa</strong>.</p>
  </section>
</article>`;