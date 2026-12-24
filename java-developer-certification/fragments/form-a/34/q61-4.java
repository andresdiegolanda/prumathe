import java.util.function.*;
public class Main {
  public static void main(String[] args) {
    IntPredicate low = n -> n < 3;
    IntPredicate high = n -> n > 6;
    IntPredicate even = n -> n % 2 == 0;
    var rule = high.or(low).and(even);
    for (int n = 1; n < 9; n++)
      if (rule.test(n))
        System.out.print(n);
    System.out.println();
  }
}
