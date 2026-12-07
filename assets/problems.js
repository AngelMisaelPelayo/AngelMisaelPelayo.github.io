/*
 * Gallery of original olympiad problems that were NOT used in a competition.
 * One entry per problem. To hide a problem (e.g. if it overlaps with a private
 * proposal set), delete its entry or set   published: false .
 * The page renders only entries with published: true.
 *
 * id             = file in the reviewed Overleaf project (lote_problemas_originales)
 * sourceOriginal = same problem in the transcription project (Problemas_originales_de_olimpiada)
 * Text is HTML; math uses \( ... \) inline and \[ ... \] display (KaTeX).
 */
window.GALLERY_PROBLEMS = [
  {
    id: "P04_COMB_montones_divisores",
    sourceOriginal: "problema-2018-4.tex",
    published: true,
    year: "2018",
    area: "Combinatorics · Games",
    title: "Piles of stones and divisors of the turn",
    statement: String.raw`
      <p>There are several piles of stones on a table, each with at least one stone. Ana and Beto take turns, with Ana starting. On each turn, a player chooses a pile that still has stones; if \(t\) moves have already been made in that pile (counting the moves of both players), the player may remove \(d\) stones from it, where \(d\) is any positive divisor of \(t + 1\) that does not exceed the number of stones in the pile. For example, if stones have already been removed from a pile on three turns, then on the next turn played in it one may remove \(1\), \(2\) or \(4\) stones. The player who removes the last stone on the table wins.</p>
      <p>Determine, in terms of the initial sizes of the piles, which of the two players has a winning strategy.</p>`,
    answer: String.raw`If the number of piles that start with exactly one stone is even, Beto wins; if it is odd, Ana wins.`,
    solution: String.raw`
      <p>One can always remove \(d = 1\), so the player to move has a move as long as some stone remains; since every move removes at least one stone, the game ends and someone wins. We call a pile <em>untouched</em> if no move has been played in it yet.</p>
      <p>We prove the following: if every pile that still has stones is untouched and the number of such piles with exactly one stone is even, then the player who does <em>not</em> have the turn has a winning strategy. To simplify, call \(P\) the player to move and \(S\) the other one. The strategy of \(S\) is to answer each move of \(P\) as follows:</p>
      <ul>
        <li>if \(P\) took the stone of an untouched one-stone pile, \(S\) takes the stone of another untouched one-stone pile;</li>
        <li>otherwise, \(S\) plays in the same pile as \(P\): if it was the second move in that pile, \(S\) removes \(1\) or \(2\) stones so that an even number remains; if not, \(S\) removes \(1\) stone.</li>
      </ul>
      <p>We show that while \(S\) follows this strategy, before each turn of \(P\):</p>
      <ol type="a">
        <li>the number of untouched piles with exactly one stone is even;</li>
        <li>every non-untouched pile that still has stones has an even number of stones, and an even number of moves have been played in it.</li>
      </ol>
      <p>At the start (a) is the hypothesis and (b) holds because there are no non-untouched piles. Suppose (a) and (b) hold before a turn of \(P\). There are three possibilities for \(P\)'s move.</p>
      <p><em>Case 1.</em> \(P\) takes the stone of an untouched one-stone pile. By (a) there were at least two such piles, so at least one other remains and \(P\) did not take the last stone on the table. \(S\) takes the stone of one of them, which is legal. Both piles become empty and the number of untouched one-stone piles drops by \(2\), so (a) and (b) are preserved.</p>
      <p><em>Case 2.</em> \(P\) plays in an untouched pile with \(n \ge 2\) stones. This is the first move in the pile, so \(P\) removes exactly one stone and \(n - 1 \ge 1\) remain; in particular the table is not emptied. The reply of \(S\) is the second move in the pile, where \(1\) or \(2\) stones may be removed: if \(n - 1\) is odd, \(S\) removes \(1\) and \(n - 2\) remain, which is even; if \(n - 1\) is even, then \(n - 1 \ge 2\) and \(S\) can remove \(2\), leaving \(n - 3\), which is even. In both cases the pile keeps an even number of stones (possibly zero), so (a) and (b) are preserved.</p>
      <p><em>Case 3.</em> \(P\) plays in a non-untouched pile with stones. By (b) the pile has an even number \(s \ge 2\) of stones and \(2m\) moves have been played in it, with \(m \ge 1\). The move of \(P\) is move number \(2m + 1\), which is odd, so \(P\) removes a divisor \(d\) of \(2m + 1\), which is odd. Then \(s - d\) is odd, and since \(s - d \ge 0\) we have \(s - d \ge 1\). So \(P\) did not empty the pile, nor the table. Then \(S\) plays move number \(2m + 2\) removing \(1\) stone, which is always legal, and the pile keeps \(s - d - 1\) stones, an even number, after \(2m + 2\) moves. Again (a) and (b) are preserved.</p>
      <p>In all three cases \(P\) never takes the last stone on the table and \(S\) can always make the move prescribed by the strategy. Since the game ends, \(S\) takes the last stone and wins.</p>
      <p>Now back to the problem. At the start all piles are untouched. If the number of one-stone piles is even, the claim above with \(P = \) Ana and \(S = \) Beto shows that Beto wins. If it is odd, Ana starts by taking the stone of a one-stone pile. If no stones remain, Ana has won. Otherwise the piles that still have stones are untouched and an even number of them have one stone; it is now Beto's turn, so the claim with \(P = \) Beto and \(S = \) Ana shows that Ana wins. \(\square\)</p>`
  },
  {
    id: "P07_TN_potencia_menos_cuadrado",
    sourceOriginal: "Problema-2019-1.tex",
    published: true,
    year: "2019",
    area: "Number Theory",
    title: "Powers minus the previous square",
    statement: String.raw`
      <p>For each integer \(m \ge 2\), let \(f(m)\) be the largest perfect square smaller than \(m\); for example, \(f(10) = 9\) and \(f(16) = 9\). Determine the largest positive integer \(k\) for which there exists an integer \(n \ge 2\) such that \(n^i - f(n^i)\) is a perfect square for every \(i = 1, 2, \dots, k\).</p>`,
    answer: String.raw`\(k = 5\).`,
    solution: String.raw`
      <p>If \(m = t^2\) with \(t \ge 2\), then \(f(m) = (t-1)^2\). Hence, when \(i\) is even, \(n^i = (n^{i/2})^2\) is a square and
      \[ n^i - f(n^i) = n^i - \left(n^{i/2} - 1\right)^2 = 2n^{i/2} - 1 . \]</p>
      <p>First, \(n = 5\) satisfies the condition for \(i = 1, 2, 3, 4, 5\). For even \(i\) the formula gives \(25 - f(25) = 2 \cdot 5 - 1\) and \(625 - f(625) = 2 \cdot 25 - 1\), so \(f(25) = 16\) and \(f(625) = 576\). For odd \(i\), \(2^2 < 5 < 3^2\), \(11^2 = 121 < 125 < 144 = 12^2\) and \(55^2 = 3025 < 3125 < 3136 = 56^2\), so \(f(5) = 4\), \(f(125) = 121\) and \(f(3125) = 3025\). Thus
      \[ 5 - 4 = 1^2, \quad 25 - 16 = 3^2, \quad 125 - 121 = 2^2, \quad 625 - 576 = 7^2, \quad 3125 - 3025 = 10^2 , \]
      and therefore \(k \ge 5\).</p>
      <p>It remains to prove that no \(n \ge 2\) satisfies the condition for all \(i = 1, 2, \dots, 6\). By the formula above, for \(i = 2\) and \(i = 6\) the condition says that \(2n - 1\) and \(2n^3 - 1\) are squares. Suppose for contradiction that \(2n - 1 = y^2\) and \(2n^3 - 1 = z^2\). Then
      \[ (2yz)^2 = 4(2n-1)(2n^3-1) = 16n^4 - 8n^3 - 8n + 4 = (4n^2 - n)^2 - (n^2 + 8n - 4) . \]
      Since \(n^2 + 8n - 4 > 0\), we have \((2yz)^2 < (4n^2 - n)^2\). On the other hand, using \((4n^2 - n)^2 - (4n^2 - n - 1)^2 = 2(4n^2 - n) - 1\),
      \[ (2yz)^2 - (4n^2 - n - 1)^2 = 2(4n^2 - n) - 1 - (n^2 + 8n - 4) = 7n^2 - 10n + 3 = (7n - 3)(n - 1) > 0 , \]
      since \(n \ge 2\). As \(4n^2 - n - 1 > 0\) and \(2yz > 0\), we get
      \[ 4n^2 - n - 1 < 2yz < 4n^2 - n , \]
      which is impossible, because \(2yz\) is an integer and there is no integer between two consecutive integers.</p>
      <p>Thus, for every \(n \ge 2\), the condition fails for \(i = 2\) or for \(i = 6\). \(\square\)</p>`
  },
  {
    id: "P12_COMB_emparejamiento_culto",
    sourceOriginal: "Problema-2020-3.tex",
    published: true,
    year: "2020",
    area: "Combinatorics",
    title: "Cultured pairings",
    statement: String.raw`
      <p>Let \(n\) and \(m\) be positive integers. There are \(2n\) people and \(m\) books, and each person read at least one of the books. A <em>pairing</em> is a way of dividing the \(2n\) people into \(n\) pairs; we say that it is <em>cultured</em> if the two members of each pair read some book in common.</p>
      <ol type="a">
        <li>Determine, in terms of \(m\), the smallest positive integer \(k\) with the following property: if each person read at least \(k\) books, then a cultured pairing exists.</li>
        <li>Determine, in terms of \(n\), the smallest positive integer \(k\) with the following property: whatever \(m\) is, if each book was read by at least \(k\) people, then a cultured pairing exists.</li>
      </ol>`,
    answer: String.raw`(a) \(k = \lfloor m/2 \rfloor + 1\). (b) \(k = n + 1\).`,
    solution: String.raw`
      <p><strong>(a)</strong> If each person read at least \(\lfloor m/2 \rfloor + 1\) books, any two people read at least \(2\lfloor m/2 \rfloor + 2 > m\) books between them counting repetitions, so they read some book in common, and every pairing is cultured.</p>
      <p>If \(k \le \lfloor m/2 \rfloor\), then \(2k \le m\) and we can choose two disjoint sets \(A\) and \(B\) of \(k\) books each. If one person read exactly the books of \(A\) and all the others exactly those of \(B\), each person read \(k\) books, but the first one shares no book with anyone and there is no cultured pairing. Therefore the smallest \(k\) is \(\lfloor m/2 \rfloor + 1\). \(\square\)</p>
      <p><strong>(b)</strong> First, \(k \le n\) is not enough. Take \(m = n + 1\) books \(L_1, L_2, \dots, L_{n+1}\) and split the people into \(x_1, x_2, \dots, x_{n+1}\) and \(y_1, \dots, y_{n-1}\) (for \(n = 1\) there are no \(y\)'s). Each \(x_i\) read only \(L_i\) and each \(y_j\) read all the books. Each book \(L_i\) was read by \(x_i\) and by the \(n - 1\) people \(y_j\), that is, by \(n\) people, and each person read at least one book. Two distinct people \(x_i\) and \(x_{i'}\) have no book in common, so in a cultured pairing each \(x_i\) would be paired with some \(y_j\), which is impossible because there are \(n + 1\) people \(x_i\) and only \(n - 1\) people \(y_j\).</p>
      <p>It remains to prove that with \(k = n + 1\) there is always a cultured pairing. Suppose for contradiction that each book was read by at least \(n + 1\) people and there is no cultured pairing. Call a pair <em>good</em> if its members read some book in common, and <em>bad</em> otherwise. Among all pairings, finitely many, choose one with the largest possible number of good pairs. Since it is not cultured, it has a bad pair \(\{a, b\}\). Let \(L\) be a book read by \(a\) and \(L'\) one read by \(b\); since the pair is bad, \(b\) did not read \(L\) and \(a\) did not read \(L'\).</p>
      <p>Let \(c\) be a person other than \(a\) who read \(L\), and let \(d\) be the partner of \(c\). Since \(b\) did not read \(L\), \(c \ne b\), so \(\{c, d\}\) is another pair of the pairing and \(d \notin \{a, b\}\). We claim that \(d\) did not read \(L'\). If \(d\) had read it, we would replace the pairs \(\{a, b\}\) and \(\{c, d\}\) by \(\{a, c\}\) and \(\{b, d\}\), leaving the others unchanged. The pair \(\{a, c\}\) is good because both read \(L\), and \(\{b, d\}\) is good because both read \(L'\), while at most one of the two removed pairs was good. The new pairing would have at least one more good pair, contradicting the choice.</p>
      <p>Now we count. The book \(L\) was read by at least \(n\) people other than \(a\), and their partners are \(n\) distinct people. By the previous paragraph none of them read \(L'\), so \(L'\) was read by at most \(2n - n = n\) people, contradicting the hypothesis. Therefore the smallest \(k\) is \(n + 1\). \(\square\)</p>`
  },
  {
    id: "P13_TN_triangulares_divisibles",
    sourceOriginal: "Problema-2020-4.tex",
    published: true,
    year: "2020",
    area: "Number Theory",
    title: "Triangular numbers that divide each other",
    statement: String.raw`
      <p>For each positive integer \(n\) let \(T_n = 1 + 2 + \dots + n\). Determine how many integers \(m\) with \(1 \le m \le T_n\) satisfy that \(T_n\) divides \(T_m\).</p>`,
    answer: String.raw`Let \(t\) be the number of distinct odd primes dividing \(n(n+1)\). There are \(2^t\) such integers \(m\) when \(n \equiv 1\) or \(2 \pmod{4}\), and \(2^t - 1\) when \(n \equiv 0\) or \(3 \pmod{4}\).`,
    solution: String.raw`
      <p>Put \(N = T_n = \frac{n(n+1)}{2}\). Exactly one of \(n\) and \(n + 1\) is even, and \(N\) is odd precisely when that even number is congruent to \(2\) modulo \(4\), that is, when \(n \equiv 1\) or \(2 \pmod{4}\). So we must prove that the count is \(2^t\) if \(N\) is odd and \(2^t - 1\) if \(N\) is even.</p>
      <p>Since \(2N = n(n+1)\), for \(m \ge 1\) we have \(N \mid T_m\) if and only if \(2N \mid m(m+1)\). Call an integer \(m \ge 0\) <em>good</em> if \(2N \mid m(m+1)\); being good depends only on the residue of \(m\) modulo \(2N\).</p>
      <p>Write \(2N = n(n+1) = q_0 q_1 \cdots q_t\), where \(q_0 \ge 2\) is the largest power of \(2\) dividing \(n(n+1)\) and \(q_1, \dots, q_t\) are the powers of the \(t\) odd primes dividing \(n(n+1)\). The \(q_i\) are pairwise coprime, so \(2N \mid m(m+1)\) if and only if each \(q_i\) divides \(m(m+1)\). Moreover, since \(\gcd(m, m+1) = 1\), the prime of which \(q_i\) is a power divides at most one of \(m\) and \(m + 1\), so \(q_i \mid m(m+1)\) if and only if \(q_i \mid m\) or \(q_i \mid m + 1\). Hence \(m\) is good if and only if, for each \(i\),
      \[ m \equiv 0 \pmod{q_i} \qquad \text{or} \qquad m \equiv -1 \pmod{q_i} . \]
      These two options are distinct because \(q_i \ge 2\), and by the Chinese remainder theorem each of the \(2^{t+1}\) ways of choosing one option for each \(i\) corresponds to exactly one residue modulo \(2N\). So \(\{0, 1, \dots, 2N - 1\}\) contains exactly \(2^{t+1}\) good integers.</p>
      <p>If \(m\) is good, so is \(2N - 1 - m\), since \((2N - 1 - m)(2N - m) \equiv m(m+1) \pmod{2N}\). The map \(m \mapsto 2N - 1 - m\) is a bijection from \(\{0, 1, \dots, N - 1\}\) to \(\{N, N + 1, \dots, 2N - 1\}\) sending good integers to good integers, and so is its inverse. Hence each half contains exactly \(2^t\) good integers.</p>
      <p>Going from \(\{0, 1, \dots, N - 1\}\) to \(\{1, 2, \dots, N\}\) means removing \(0\) and adding \(N\). The number \(0\) is always good. The number \(N\) is good if and only if \(2N \mid N(N+1)\), that is, if and only if \(N\) is odd. Therefore \(\{1, 2, \dots, N\}\) contains \(2^t\) good integers if \(N\) is odd and \(2^t - 1\) if \(N\) is even. \(\square\)</p>`
  },
  {
    id: "P01_TN_divisores_pares_impares",
    sourceOriginal: "problema-2018-1.tex",
    published: true,
    year: "2018",
    area: "Number Theory",
    title: "Even and odd divisors",
    statement: String.raw`
      <p>For each positive integer \(n\), let \(P(n)\) be the product of the number of positive even divisors of \(n\) and the sum of those divisors, and let \(I(n)\) be the product of the number of positive odd divisors of \(n\) and the sum of those divisors; if \(n\) has no even divisors, \(P(n) = 0\). For example, the even divisors of \(12\) are \(2, 4, 6, 12\) and the odd ones are \(1, 3\), so \(P(12) = 4 \cdot 24 = 96\) and \(I(12) = 2 \cdot 4 = 8\). Determine all positive integers \(n\) such that
      \[ |P(n) - I(n)| = 3n - 1 . \]</p>`,
    answer: String.raw`\(n = 3\) and \(n = 4\).`,
    solution: null
  },
  {
    id: "P02_TN_potencias_de_k",
    sourceOriginal: "problema-2018-2.tex",
    published: true,
    year: "2018",
    area: "Number Theory",
    title: "Powers of k dividing aⁿ + bⁿ",
    statement: String.raw`
      <p>Let \(a\) and \(b\) be coprime positive integers and let \(k > 1\) be an odd integer such that \(k\) divides \(a + b\), but \(k^2\) does not divide \(a + b\). Prove that there is no integer \(n > 1\) such that \(k^n\) divides \(a^n + b^n\).</p>`,
    answer: null,
    solution: String.raw`
      <p>For a prime \(p\) and an integer \(x \ne 0\), write \(v_p(x)\) for the exponent of \(p\) in the factorization of \(x\).</p>
      <p>Let \(p\) be any prime divisor of \(k\). Since \(k\) is odd, \(p\) is odd, and since \(k \mid a + b\), also \(p \mid a + b\). Moreover \(p \nmid a\): otherwise \(p \mid b\), impossible because \(a\) and \(b\) are coprime. Similarly \(p \nmid b\). Let \(n > 1\); we distinguish two cases according to its parity.</p>
      <p><em>Case \(n\) even.</em> Since \(b \equiv -a \pmod{p}\) and \(n\) is even, \(a^n + b^n \equiv 2a^n \pmod{p}\), and \(p\) does not divide \(2a^n\). So \(p \nmid a^n + b^n\), and even more so \(k^n \nmid a^n + b^n\).</p>
      <p><em>Case \(n\) odd.</em> Here \(n \ge 3\). There is a prime \(p \mid k\) with \(v_p(a + b) < 2v_p(k)\): otherwise \(k^2\) would divide \(a + b\). Fix that prime and put \(\alpha = v_p(k) \ge 1\), so \(v_p(a + b) \le 2\alpha - 1\). By the lifting-the-exponent lemma, since \(p\) is odd, \(p \mid a + b\), \(p \nmid ab\) and \(n\) is odd,
      \[ v_p(a^n + b^n) = v_p(a + b) + v_p(n) \le 2\alpha - 1 + v_p(n) . \]
      Suppose for contradiction that \(k^n \mid a^n + b^n\). Then \(v_p(a^n + b^n) \ge n\alpha\), so
      \[ v_p(n) \ge n\alpha - 2\alpha + 1 = (n - 2)\alpha + 1 \ge n - 1 . \]
      But \(p^{v_p(n)} \mid n\) and \(p \ge 3\), so
      \[ n \ge p^{v_p(n)} \ge 3^{n-1} = (1 + 2)^{n-1} \ge 1 + 2(n - 1) = 2n - 1 > n , \]
      which is absurd. In neither case does \(k^n\) divide \(a^n + b^n\). \(\square\)</p>`
  },
  {
    id: "P08_TN_cuadrados_cubo_primo",
    sourceOriginal: "Problema-2019-2.tex",
    published: true,
    year: "2019",
    area: "Number Theory",
    title: "Squares around a prime cube",
    statement: String.raw`
      <p>Determine all primes \(p\) for which there exist positive integers \(a\), \(b\) and \(c\) such that
      \[ a^2 + b^2 = p^3 \qquad \text{and} \qquad a^2 + p^3 = c^2 . \]</p>`,
    answer: String.raw`Only \(p = 5\).`,
    solution: String.raw`
      <p>For \(p = 5\) take \(a = 10\), \(b = 5\) and \(c = 15\): \(100 + 25 = 125\) and \(100 + 125 = 225 = 15^2\). We show that no other prime works.</p>
      <p>Let \(p\) be a prime for which such \(a\), \(b\), \(c\) exist. From the second equality, \((c - a)(c + a) = c^2 - a^2 = p^3\), and since \(c^2 > a^2\) and \(a, c > 0\), we have \(0 < c - a < c + a\). Then \(c - a\) is one of the divisors \(1, p, p^2, p^3\) of \(p^3\) and satisfies \((c - a)^2 < p^3\); since \((p^2)^2 = p^4 > p^3\), we get \(c - a = 1\) or \(c - a = p\).</p>
      <p><em>Case \(c - a = 1\).</em> Then \(c + a = p^3\), so \(p^3 = 2a + 1\). Since \(b > 0\), the first equality gives \(a^2 < p^3 = 2a + 1\), that is, \((a - 1)^2 < 2\), so \(a \le 2\) and \(p^3 = 2a + 1 \le 5\), impossible because \(p^3 \ge 8\).</p>
      <p><em>Case \(c - a = p\).</em> Then \(c + a = p^2\), so \(2a = p^2 - p\). Substituting in the first equality,
      \[ 4b^2 = 4p^3 - (2a)^2 = p^2\left(4p - (p-1)^2\right) = p^2\left(8 - (p - 3)^2\right) . \]
      Since \(b > 0\), necessarily \((p - 3)^2 < 8\), that is, \(|p - 3| \le 2\), and the prime \(p\) lies in \(\{2, 3, 5\}\). For \(p = 2\) we get \(4b^2 = 4 \cdot 7\), and for \(p = 3\) we get \(4b^2 = 9 \cdot 8\), that is, \(b^2 = 7\) and \(b^2 = 18\), which are not squares.</p>
      <p>Therefore no prime other than \(5\) works. \(\square\)</p>`
  }
];

/*
 * Competition problems (already public). Same shape as above.
 * `status` is shown as a small badge; `note` is a one-line provenance line.
 */
window.COMPETITION_PROBLEMS = [
  {
    id: "omm-2018-p4",
    published: true,
    competition: "Mexican Mathematical Olympiad (OMM) 2018",
    label: "Problem 4",
    note: "National final, Campeche. Problem author: Angel Misael Pelayo Gómez (listed in the official OMM 2018 booklet).",
    originalNote: "Used essentially as I proposed it: my original statement did not restrict \\(n\\) (my solution also treated the case \\(n = 1\\)); the competition added the condition \\(n \\ge 2\\).",
    area: "Algebra / Optimization",
    title: "Maximum product of triangular numbers",
    statement: String.raw`
      <p>Let \(n \ge 2\) be an integer. For each \(k\)-tuple of positive integers \(a_1, a_2, \dots, a_k\) with \(a_1 + a_2 + \dots + a_k = n\), consider the numbers \(S_i = 1 + 2 + \dots + a_i\) for \(1 \le i \le k\). Determine, in terms of \(n\), the maximum possible value of the product \(S_1 S_2 \cdots S_k\).</p>`,
    answer: String.raw`Writing \(n = 3p + r\): the maximum is \(6^p\) if \(r = 0\), \(10 \cdot 6^{p-1}\) if \(r = 1\), and \(3 \cdot 6^p\) if \(r = 2\).`,
    solution: String.raw`
      <p>Write \(T(a) = \tfrac{a(a+1)}{2}\), so \(S_i = T(a_i)\); \(T(1) = 1\), \(T(2) = 3\), \(T(3) = 6\), \(T(4) = 10\). The product does not depend on the order of the parts. The claimed values are attained with parts equal to \(3\), plus one part equal to \(2\) (if \(n \equiv 2\)) or one part equal to \(4\) (if \(n \equiv 1 \pmod 3\)).</p>
      <p>Take a decomposition of \(n\) with maximum product \(P\); each of the following replacements keeps the sum and would increase the product, so none can apply:</p>
      <ul>
        <li><strong>No part equals 1</strong> (for \(n \ge 2\)): merge it into another part \(a\), since \(T(a+1) > T(a) = T(1)T(a)\).</li>
        <li><strong>No part is \(\ge 5\)</strong>: replace \(a \ge 5\) by \(a - 2\) and \(2\), since \(T(2)T(a-2) - T(a) = a(a-5) + 3 > 0\).</li>
        <li><strong>At most one part is 2</strong>: two 2's become a 4, since \(T(2)^2 = 9 < 10 = T(4)\).</li>
        <li><strong>At most one part is 4</strong>: two 4's become \(3, 3, 2\), since \(T(4)^2 = 100 < 108 = T(3)^2 T(2)\).</li>
        <li><strong>No 2 together with a 4</strong>: replace by \(3, 3\), since \(T(2)T(4) = 30 < 36 = T(3)^2\).</li>
      </ul>
      <p>So all parts equal \(3\) except possibly one part equal to \(2\) or \(4\), and the residue of \(n\) modulo \(3\) decides which. This gives exactly the stated maxima. \(\square\)</p>`
  },
  {
    id: "ommf-2026-p5",
    published: true,
    competition: "Mexican Women's Mathematical Olympiad (OMMF) 2026",
    label: "Problem 5",
    note: "5th National Women's Contest, Puebla. Based on a proposal I submitted.",
    originalNote: "The competition used part (a), reworded with warriors; part (b) was not used.",
    original: {
      statement: String.raw`
      <p>A group of mages attacks a dragon for \(2026\) days. Initially there is only one mage. Each day exactly one of the following actions is carried out:</p>
      <ul>
        <li><strong>Attack:</strong> each mage deals \(1\) point of damage to the dragon.</li>
        <li><strong>Train:</strong> a new mage is trained. No mage attacks that day.</li>
      </ul>
      <ol class="parts" type="a">
        <li>What is the maximum total damage that can be dealt?</li>
        <li>Suppose now that each mage can attack for at most \(1013\) days after being trained. If a mage is trained on day \(i\), then it can attack from day \(i+1\) to day \(i+1013\).<br>
        What is the maximum total damage in this case?</li>
      </ol>`,
      solution: String.raw`
      <p><strong>Answer:</strong> \(\dfrac{1013 \cdot 1014}{2} = 513\,591\).</p>
      <p>Let \(L = 1013\), so the campaign lasts \(2L = 2026\) days. We regard the initial mage as trained on day \(0\), so it can attack on days \(1, 2, \dots, L\).</p>
      <p><strong>Training days can be put first.</strong> Suppose an attack day \(A\) on day \(d\) is immediately followed by a training day \(E\) on day \(d+1\), and swap them to \(E, A\).</p>
      <ul>
        <li><em>Mages trained before day \(d\):</em> they attack on day \(d\) before the swap and on day \(d+1\) after it. Such a mage loses this attack only if its lifespan ends exactly on day \(d\), i.e. it was trained on day \(d - L\). At most one mage was trained that day, so at most \(1\) point of damage is lost, and only if \(d \ge L\).</li>
        <li><em>The newly trained mage:</em> originally trained on day \(d+1\), it could attack from day \(d+2\) to day \(d+L+1\); after the swap it is trained on day \(d\) and can attack from day \(d+1\) to day \(d+L\). It gains an attack on day \(d+1\), which is now an attack day. It can lose an attack at the end of its lifespan only if \(d+L+1 \le 2L\), i.e. \(d \le L-1\).</li>
      </ul>
      <p>The two possible losses (\(d \ge L\) and \(d \le L-1\)) cannot happen together. So the swap gains \(1\) from the new mage and loses at most \(1\) from the earlier mages: the total never decreases. Repeating the swap, some optimal strategy has the form \(\underbrace{E, \dots, E}_{k} , \underbrace{A, \dots, A}_{2L-k}\).</p>
      <p><strong>Case \(0 \le k \le L\).</strong> The initial mage contributes \(L-k\). A mage trained on day \(i \le k\) can attack up to day \(i+L\), and attacks start on day \(k+1\), so it contributes \(i+L-k\). Hence</p>
      \[ S(k) = (L-k) + \sum_{i=1}^{k} (i+L-k) = L - k + \frac{k(k+1)}{2} + k(L-k) = (k+1)\left(L - \frac{k}{2}\right). \]
      <p>Then \(S(k+1) - S(k) = L - k - 1\), so \(S\) increases up to \(k = L-1\) and \(S(L) = S(L-1)\): on this range the maximum is reached at \(k = L-1\) and \(k = L\).</p>
      <p><strong>Case \(L \le k \le 2L\).</strong> The initial mage has expired before the attacks begin. On an attack day \(t\) (\(k+1 \le t \le 2L\)), the active mages are those trained on days \(i\) with \(t-L \le i \le k\), so there are \(k+L+1-t\) of them. From \(t = k+1\) to \(t = 2L\) this gives \(L, L-1, \dots, k-L+1\), an arithmetic progression of \(2L-k\) terms:</p>
      \[ S(k) = \frac{(2L-k)(k+1)}{2}, \qquad S(k+1) - S(k) = L - k - 1 < 0 . \]
      <p>So \(S\) is strictly decreasing here, and the maximum on this range is at \(k = L\).</p>
      <p><strong>Conclusion.</strong> The global maximum is at \(k = L-1\) or \(k = L\). For \(k = L = 1013\), after \(1013\) training days there are \(1013\) attack days with \(1013, 1012, \dots, 1\) active mages, so</p>
      \[ S_{\max} = \frac{1013 \cdot 1014}{2} = 513\,591 . \qquad \square \]`,
    },
    area: "Combinatorics / Optimization",
    title: "Defending the village from the dragon",
    statement: String.raw`
      <p>A warrior, with the help of a village, will attack a dragon for \(2026\) days. Each day exactly one of the following actions is carried out:</p>
      <ul>
        <li><em>Attack:</em> each warrior deals \(1\) point of damage to the dragon.</li>
        <li><em>Train:</em> exactly one villager trains and becomes a warrior. No warrior attacks that day.</li>
      </ul>
      <p>The total damage is the sum of the damage dealt over the \(2026\) days. The village initially has one warrior. What is the maximum total damage the dragon can receive?</p>`,
    answer: String.raw`\(1013 \cdot 1014 = 1\,027\,182\).`,
    solution: String.raw`
      <p>Suppose some attack day is immediately followed by a training day. Swapping them leaves the same number of warriors afterwards, and the new training day comes one day earlier, so the attack day now has one more warrior: total damage grows by at least \(1\). Hence an optimal plan trains for \(k\) days first and then attacks on the remaining \(2026 - k\) days.</p>
      <p>With \(k\) training days there are \(k + 1\) warriors, so the damage is \((k+1)(2026 - k)\). This quadratic in \(k\) is maximized at \(k = 1013\) (the vertex is at \(1012.5\)), giving \(1014 \cdot 1013 = 1\,027\,182\). \(\square\)</p>`
  },
  {
    id: "oim-2021-p5",
    published: true,
    competition: "Iberoamerican Mathematical Olympiad (OIM) 2021",
    label: "Problem 5",
    note: "My proposal. The jury rewrote the statement and used only the case n = 2021 of my general version.",
    original: {
      statement: String.raw`
      <p>For a set \(A\) of integers, let \(s(A)\) be the sum of its elements, and let \([n] = \{1, 2, \dots, n\}\). A partition of \([n]\) into two non-empty sets \(A, B\) is called <em>perfect</em> if \(s(A)\,s(B)\) is a perfect square.</p>
      <p>Prove that, for a given \(n\), a perfect partition of \([n]\) exists if and only if \(\frac{n(n+1)}{2}\) has a divisor that can be written as a sum of two squares \(u^2 + v^2\) of positive integers.</p>`
    },
    area: "Number Theory / Combinatorics",
    title: "A partition with a square product",
    statement: String.raw`
      <p>For a finite set \(C\) of integers, let \(S(C)\) denote the sum of its elements. Find two non-empty, disjoint sets \(A\) and \(B\) whose union is \(\{1, 2, \dots, 2021\}\) and such that the product \(S(A)\,S(B)\) is a perfect square.</p>`,
    answer: null,
    solution: String.raw`
      <p>Let \(N = 1 + 2 + \dots + 2021 = \tfrac{2021 \cdot 2022}{2} = 6063 \cdot 337\).</p>
      <p><strong>Every sum is attainable.</strong> For every integer \(k\) with \(0 \le k \le N\) there is a subset of \(\{1, 2, \dots, 2021\}\) with sum \(k\). By induction on \(k\): the empty set works for \(k = 0\). If \(A\) has sum \(k < N\), let \(m\) be the smallest element not in \(A\). If \(m = 1\), add \(1\); if \(m \ge 2\), then \(m - 1 \in A\), and replacing \(m - 1\) by \(m\) increases the sum by \(1\).</p>
      <p><strong>Construction.</strong> Since \(337 = 9^2 + 16^2\), take \(a = 6063 \cdot 9^2 = 491103\) and \(N - a = 6063 \cdot 16^2\). Both are positive and smaller than \(N\), and
      \[ a\,(N - a) = 6063^2 \cdot 9^2 \cdot 16^2 = (6063 \cdot 144)^2 . \]
      Let \(A\) be a subset with sum \(a\) and \(B\) its complement. Then \(A\) and \(B\) are non-empty, disjoint, their union is \(\{1, 2, \dots, 2021\}\), and \(S(A)\,S(B)\) is a perfect square. \(\square\)</p>`
  }
];
