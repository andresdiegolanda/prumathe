public class Count {
  public static void main(String[] args) {
    Rule rule = () -> 14;
    System.out.println(rule.days() + " " + rule.twice());
    Child child = () -> 21;
    System.out.println(child.days());
  }
}

@FunctionalInterface
interface Rule {
  int days();

  boolean equals(Object other);

  String toString();

  default int twice() {
    return 2 * days();
  }

  static int max() {
    return 30;
  }
}

interface Child extends Rule {}
