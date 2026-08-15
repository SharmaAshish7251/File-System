import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import { File, Paths } from "expo-file-system";

const Homescreen = () => {
  const [status, setStatus] = useState("");
  const [isWriting, setIsWriting] = useState(false);

  const [form, setForm] = useState({
    title: "",
    code: "",
    hashtag: "",
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  // Create once, not on every render
  const demoFile = useMemo(() => new File(Paths.document, "demo.txt"), []);

  const writeFile = useCallback(async () => {
    setIsWriting(true);
    try {
      await demoFile.write(JSON.stringify(form, null, 2));
      setForm(form);
    } catch (error) {
      console.error("Failed to write file:", error);
      setStatus("Failed to write file");
    } finally {
      setIsWriting(false);
    }
  }, [demoFile, form]);

  const append = useCallback(async () => {
    setIsWriting(true);
    try {
      await demoFile.write(JSON.stringify(form, null, 2));
      setStatus("File updated");
    } catch (error) {
      console.error("failed to append file:", error);
      setStatus("Failed to update file");
    } finally {
      setIsWriting(false);
    }
  }, [demoFile]);

  const readFile = async () => {
    const data = await demoFile.text();
    setStatus(data);
    console.log("TYPE:", typeof data);

    return data;
  };

  return (
    <View style={styles.container}>
      <Text>Homescreen</Text>
      <TextInput
        value={form.title}
        onChangeText={(value) => handleChange("title", value)}
        placeholder="Email"
      />

      <TextInput
        value={form.code}
        onChangeText={(value) => handleChange("code", value)}
        placeholder="Password"
      />
      <TextInput
        value={form.hashtag}
        onChangeText={(value) => handleChange("hashtag", value)}
        placeholder="name"
      />
      <Button
        title={isWriting ? "Writing..." : "Write file"}
        onPress={writeFile}
        disabled={isWriting}
      />
      <Button
        title={isWriting ? "Reading..." : "Read file"}
        onPress={readFile}
        disabled={isWriting}
      />
      <Text>{status}</Text>
    </View>
  );
};

export default Homescreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
});
