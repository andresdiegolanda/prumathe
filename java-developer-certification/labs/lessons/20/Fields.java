public class Fields {
  public static void main(String[] args) {
    for (Kind k : Kind.values()) {
      System.out.println(k.ordinal() + " " + k + " " + k.days() + " " + k.renews());
    }
  }
}

enum Kind {
  BOOK(21, true),
  MAP(7),
  FILM(3);

  private final int days;
  private final boolean renews;

  Kind(int days, boolean renews) {
    this.days = days;
    this.renews = renews;
  }

  Kind(int days) {
    this(days, false);
  }

  int days() {
    return days;
  }

  boolean renews() {
    return renews;
  }
}
