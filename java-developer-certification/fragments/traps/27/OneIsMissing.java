public class OneIsMissing {
  public static void main(String[] args) {
    Object any = "Dune";
    int days = 0;
    switch (any) {
      case String s -> days = 7;
      case Integer n -> days = n;
    }
  }
}
