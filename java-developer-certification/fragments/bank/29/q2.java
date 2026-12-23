import java.io.*;
public class Main {
  public static void main(String[] args) {
    int n = 0;
    try { n++; } catch (IOException e) { }
    try { n++; } catch (Exception e) { }
    try { n++; } catch (Error e) { }
    try { n++; } catch (Torn e) { }
    try { n++; } catch (Throwable e) { }
  }
}
class Torn extends Exception { }
