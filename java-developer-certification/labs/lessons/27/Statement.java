public class Statement {
  public static void main(String[] args) {
    Object any = 3.5;
    switch (any) {
      case String s -> System.out.println(s);
      case Integer n -> System.out.println(n);
    }
  }
}
