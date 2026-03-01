.PHONY: all
all: ext

.PHONY: clean
clean:
	rm -rf dist/

.PHONY: ext
ext: clean
	mkdir -p dist/
	cd src && zip -r ../dist/firefox-altjk-tabs.xpi *
