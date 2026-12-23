import java.io.*;
public class Main {
  public static void main(String[] args) {
    try { open(); }
    catch (RuntimeException e) { }
    catch (ArithmeticException e) { }
    catch (Exception e) { }
    catch (Error e) { }
    catch (IOException e) { }
  }
  static void open()
      throws IOException { }
}
