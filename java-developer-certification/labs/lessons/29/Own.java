public class Own {
  public static void main(String[] args) {
    try {
      lend("x");
    } catch (LoanException e) {
      System.out.println(e.getMessage() + ", " + e.member);
      System.out.println(e.getCause());
      throw e;
    }
  }

  static void lend(String days) {
    try {
      System.out.println(Integer.parseInt(days));
    } catch (NumberFormatException e) {
      throw new LoanException("bad loan", "Emma", e);
    }
  }
}

class LoanException extends RuntimeException {
  final String member;

  LoanException(String message, String member, Throwable cause) {
    super(message, cause);
    this.member = member;
  }
}
