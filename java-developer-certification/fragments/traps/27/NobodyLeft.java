public class NobodyLeft {
  public static void main(String[] args) {
    Object any = 7;
    System.out.println(switch (any) {
      case Number n -> "number";
      case Integer n -> "integer";
      default -> "other";
    });
  }
}
